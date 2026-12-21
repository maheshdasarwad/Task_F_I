const InterviewSession = require("../models/voiceSession.model");
const InterviewReport = require("../models/interviewReport.model");
const { evaluateAnswers, generateSessionReport } = require("../services/ai.service");
const { synthesizeQuestion } = require("../services/tts.service");
const { transcribeAudio } = require("../services/stt.service")

/**
 * @desc    Create a new voice interview session from an existing interview report
 * @route   POST /api/voice-interview/session
 * @access  Private
 */
async function createSession(req, res) {
    const { interviewReportId, questionCount = 5 } = req.body;

    if (!interviewReportId) {
        return res.status(400).json({ message: "interviewReportId is required." });
    }

    const report = await InterviewReport.findOne({
        _id: interviewReportId,
        user: req.user.id
    });

    if (!report) {
        return res.status(404).json({ message: "Interview report not found." });
    }

    const technical = report.technicalQuestions.map((q) => ({
        type: "technical",
        question: q.question,
        idealAnswer: q.answer
    }));

    const behavioral = report.behavioralQuestions.map((q) => ({
        type: "behavioral",
        question: q.question,
        idealAnswer: q.answer
    }));

    const allQuestions = [...technical, ...behavioral];
    const shuffled = allQuestions.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(questionCount, allQuestions.length));

    const questions = selected.map((q, i) => ({
        index: i,
        type: q.type,
        question: q.question,
        idealAnswer: q.idealAnswer
    }));

    const session = await InterviewSession.create({
        interviewReport: interviewReportId,
        user: req.user.id,
        status: "in_progress",
        questions,
        answers: []
    });

    res.status(201).json({
        message: "Interview session created successfully.",
        session: {
            _id: session._id,
            status: session.status,
            totalQuestions: session.questions.length,
            questions: session.questions.map((q) => ({
                index: q.index,
                type: q.type,
                question: q.question
            }))
        }
    });
}


/**
 * @desc    Get session details and current progress
 * @route   GET /api/voice-interview/session/:sessionId
 * @access  Private
 */
async function getSession(req, res) {
    const session = await InterviewSession.findOne({
        _id: req.params.sessionId,
        user: req.user.id
    });

    if (!session) {
        return res.status(404).json({ message: "Session not found." });
    }

    const answeredIndexes = session.answers.map((a) => a.questionIndex);

    res.status(200).json({
        message: "Session fetched successfully.",
        session: {
            _id: session._id,
            status: session.status,
            totalQuestions: session.questions.length,
            answeredCount: session.answers.length,
            answeredIndexes,
            overallScore: session.overallScore,
            overallFeedback: session.overallFeedback,
            completedAt: session.completedAt,
            questions: session.questions.map((q) => ({
                index: q.index,
                type: q.type,
                question: q.question,
                idealAnswer: session.status === "completed" ? q.idealAnswer : undefined
            })),
            answers: session.answers
        }
    });
}


/**
 * @desc    Get TTS audio for a specific question
 * @route   GET /api/voice-interview/session/:sessionId/question/:questionIndex/audio
 * @access  Private
 */
async function getQuestionAudio(req, res) {
    const { sessionId, questionIndex } = req.params;

    const session = await InterviewSession.findOne({
        _id: sessionId,
        user: req.user.id
    });

    if (!session) {
        return res.status(404).json({ message: "Session not found." });
    }

    const question = session.questions.find(
        (q) => q.index === parseInt(questionIndex)
    );

    if (!question) {
        return res.status(404).json({ message: "Question not found." });
    }

    const audioBuffer = await synthesizeQuestion(question.question);

    res.set({
        "Content-Type": "audio/mpeg",
        "Content-Length": audioBuffer.length,
        "Content-Disposition": `inline; filename="question-${questionIndex}.mp3"`
    });

    res.send(audioBuffer);
}


/**
 * @desc    Submit transcript for a question — just store it, NO AI evaluation yet
 *          (evaluation happens in batch at completeSession for speed)
 * @route   POST /api/voice-interview/session/:sessionId/answer
 * @access  Private
 */
async function submitAnswer(req, res) {
    const { sessionId } = req.params
    const questionIndex = req.body?.questionIndex

    if (questionIndex === undefined || questionIndex === null || questionIndex === "") {
        return res.status(400).json({ message: "questionIndex is required." })
    }

    const session = await InterviewSession.findOne({
        _id: sessionId,
        user: req.user.id
    })

    if (!session) {
        return res.status(404).json({ message: "Session not found." })
    }

    if (session.status === "completed") {
        return res.status(400).json({ message: "Session is already completed." })
    }

    const question = session.questions.find(
        (q) => q.index === parseInt(questionIndex)
    )

    if (!question) {
        return res.status(404).json({ message: "Question not found." })
    }

    const alreadyAnswered = session.answers.find(
        (a) => a.questionIndex === parseInt(questionIndex)
    )

    if (alreadyAnswered) {
        return res.status(400).json({ message: "Question already answered." })
    }

    // Transcribe audio if file uploaded, otherwise use text transcript from body
    let transcript = req.body.transcript || ""

    if (req.file) {
        try {
            transcript = await transcribeAudio(req.file.buffer, req.file.mimetype)
        } catch (err) {
            console.error("STT failed:", err.message)
            transcript = "Could not transcribe audio."
        }
    }

    if (!transcript || transcript.trim().length === 0) {
        transcript = "No answer provided."
    }

    // Store transcript immediately — no AI evaluation here (done in batch at the end)
    session.answers.push({
        questionIndex: parseInt(questionIndex),
        transcript: transcript.trim(),
        answeredAt: new Date()
    })

    await session.save()

    res.status(200).json({
        message: "Answer saved successfully.",
        result: { transcript }
    })
}


// Share work only between requests from the same authenticated owner.
const pendingReports = new Map();

async function completeSession(req, res) {
    const filter = { _id: req.params.sessionId, user: req.user.id };
    const key = filter.user + ":" + filter._id.toLowerCase();
    try {
        if (!pendingReports.has(key)) {
            pendingReports.set(key, buildReport(filter).finally(() => pendingReports.delete(key)));
        }
        const session = await pendingReports.get(key);
        if (!session) {
            return res.status(404).json({ message: "Session not found." });
        }
        if (!session.answers.length) {
            return res.status(400).json({ message: "No answers submitted yet." });
        }
        return sendReport(res, session);
    } catch (err) {
        const status = err.status === 503 || err.status === 502 ? err.status : 500;
        console.error("Interview report failed", { status, type: err.name });
        return res.status(status).json({
            message: status === 503
                ? "Interview evaluation is temporarily unavailable. Please retry later."
                : "Could not generate the report. Your submitted answers are saved. Please retry."
        });
    }
}

async function buildReport(filter) {
    const session = await InterviewSession.findOne(filter);
    if (!session || session.status === "completed" || !session.answers.length) {
        return session;
    }

    const indexes = new Set();
    const answers = session.answers.map(answer => {
        const { questionIndex, transcript } = answer;
        const question = session.questions.find(q => q.index === questionIndex);
        if (!Number.isInteger(questionIndex) || !question || indexes.has(questionIndex)) {
            throw new Error("Invalid interview answer index");
        }
        indexes.add(questionIndex);
        return { questionIndex, question: question.question, idealAnswer: question.idealAnswer, userTranscript: transcript };
    });

    const isAnswered = answer => Boolean(answer.userTranscript?.trim()) &&
        answer.userTranscript !== "No answer provided.";
    const evaluations = await evaluateAnswers(answers.filter(isAnswered));
    const answeredQuestions = answers.map((answer, index) => {
        const { score, feedback } = isAnswered(answer)
            ? evaluations.get(answer.questionIndex)
            : { score: 0, feedback: "No answer was provided." };
        session.answers[index].score = score;
        session.answers[index].feedback = feedback;
        return { question: answer.question, transcript: answer.userTranscript, score, feedback };
    });

    const report = await InterviewReport.findById(session.interviewReport) || { title: "Interview" };
    const { overallScore, overallFeedback } = await generateSessionReport({
        jobTitle: report.title || "the role",
        answeredQuestions
    });

    // Commit all results together only if no answers were added while evaluating.
    const saved = await InterviewSession.findOneAndUpdate(
        { ...filter, status: "in_progress", __v: session.__v },
        { $set: {
            answers: session.answers, overallScore, overallFeedback,
            status: "completed", completedAt: new Date()
        }, $inc: { __v: 1 } },
        { returnDocument: "after", runValidators: true }
    );
    if (saved) return saved;
    const existing = await InterviewSession.findOne({ ...filter, status: "completed" });
    if (!existing) throw new Error("Session changed during evaluation");
    return existing;
}

function sendReport(res, session) {
    const { overallScore, overallFeedback } = session;
    res.status(200).json({
        message: "Interview session completed.",
        report: {
            overallScore,
            overallFeedback,
            totalQuestions:  session.questions.length,
            answeredCount:   session.answers.length,
            answers:         session.answers,
            questions: session.questions.map(q => ({
                index:       q.index,
                type:        q.type,
                question:    q.question,
                idealAnswer: q.idealAnswer
            }))
        }
    })
}


/**
 * @desc    List all sessions for logged in user
 * @route   GET /api/voice-interview/sessions
 * @access  Private
 */
async function getAllSessions(req, res) {
    const sessions = await InterviewSession.find({ user: req.user.id })
        .sort({ createdAt: -1 })
        .select("-questions.idealAnswer -answers.transcript")
        .populate("interviewReport", "title matchScore");

    res.status(200).json({
        message: "Sessions fetched successfully.",
        sessions
    });
}

module.exports = {
    createSession,
    getSession,
    getQuestionAudio,
    submitAnswer,
    completeSession,
    getAllSessions
};
