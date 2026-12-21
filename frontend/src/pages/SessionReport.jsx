import { useLocation, useNavigate, useParams } from "react-router-dom"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Download, Brain } from "lucide-react"
import api from "../services/api"
import AnimatedBackground from "../components/AnimatedBackground"

// ── helpers ──────────────────────────────────────────────────────────────────
function scoreColor(s) {
    if (s >= 7) return "text-emerald-600"
    if (s >= 4) return "text-amber-600"
    return "text-rose-600"
}
function scoreBg(s) {
    if (s >= 7) return "border-emerald-200 bg-emerald-50"
    if (s >= 4) return "border-amber-200 bg-amber-50"
    return "border-rose-200 bg-rose-50"
}
function scoreBarColor(s) {
    if (s >= 7) return "#059669"
    if (s >= 4) return "#d97706"
    return "#e11d48"
}
function overallLabel(s) {
    if (s >= 9) return "Outstanding"
    if (s >= 7) return "Strong"
    if (s >= 5) return "Developing"
    if (s >= 3) return "Needs Work"
    return "Needs Significant Improvement"
}
function overallBadgeClass(s) {
    if (s >= 7) return "bg-emerald-50 text-emerald-600 border border-emerald-200"
    if (s >= 4) return "bg-amber-50 text-amber-600 border border-amber-200"
    return "bg-rose-50 text-rose-600 border border-rose-200"
}
function formatDate(d) {
    if (!d) return ""
    return new Date(d).toLocaleDateString("en-US", {
        year: "numeric", month: "long", day: "numeric",
        hour: "2-digit", minute: "2-digit"
    })
}

// ── Circular score gauge ──────────────────────────────────────────────────────
function ScoreGauge({ score }) {
    const r   = 52
    const circ = 2 * Math.PI * r
    const pct  = (score / 10) * 0.75          // 75% of circle used
    const dash = circ * pct
    const gap  = circ - dash
    const rot  = -225                          // start at bottom-left

    return (
        <svg viewBox="0 0 128 128" className="w-40 h-40 mx-auto">
            {/* track */}
            <circle cx="64" cy="64" r={r} fill="none" stroke="#e8e0d6" strokeWidth="10"
                strokeDasharray={`${circ * 0.75} ${circ * 0.25}`}
                strokeDashoffset={0}
                strokeLinecap="round"
                transform={`rotate(${rot} 64 64)`}
            />
            {/* fill */}
            <circle cx="64" cy="64" r={r} fill="none"
                stroke={scoreBarColor(score)} strokeWidth="10"
                strokeDasharray={`${dash} ${gap + circ * 0.25}`}
                strokeDashoffset={0}
                strokeLinecap="round"
                transform={`rotate(${rot} 64 64)`}
                style={{ transition: "stroke-dasharray 0.8s cubic-bezier(.4,0,.2,1)" }}
            />
            {/* label */}
            <text x="64" y="58" textAnchor="middle" fill="#2c2420"
                fontSize="26" fontWeight="700" fontFamily="sans-serif">
                {score}
            </text>
            <text x="64" y="76" textAnchor="middle" fill="#8b7a66"
                fontSize="12" fontFamily="sans-serif">
                out of 10
            </text>
        </svg>
    )
}

// ── Mini bar for question scores ──────────────────────────────────────────────
function ScoreBar({ score }) {
    return (
        <div className="flex items-center gap-2 mt-1">
            <div className="flex-1 h-1.5 bg-[#e8e0d6] rounded-full overflow-hidden">
                <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${(score / 10) * 100}%`, backgroundColor: scoreBarColor(score) }}
                />
            </div>
            <span className={`text-xs font-bold tabular-nums ${scoreColor(score)}`}>{score}/10</span>
        </div>
    )
}

// ── Print styles injected once ────────────────────────────────────────────────
const PRINT_CSS = `
@media print {
    body { background: #fff !important; color: #111 !important; font-family: sans-serif; }
    .no-print { display: none !important; }
    .print-page { background: #fff !important; color: #111 !important; padding: 0 !important; }
    .print-card { border: 1px solid #e5e7eb !important; border-radius: 8px; background: #fff !important; margin-bottom: 16px; page-break-inside: avoid; }
    .print-text-dark { color: #111 !important; }
    .print-text-mid  { color: #374151 !important; }
    .print-text-muted{ color: #6b7280 !important; }
    .print-section-bg { background: #f9fafb !important; }
    h1, h2, h3 { color: #111 !important; }
    svg text { fill: #111 !important; }
    @page { margin: 15mm; }
}
`

export default function SessionReport() {
    const { id }    = useParams()
    const { state } = useLocation()
    const navigate  = useNavigate()
    const reportRef = useRef(null)

    const [report, setReport]         = useState(state?.report || null)
    const [loading, setLoading]       = useState(!state?.report)
    const [expandedIdx, setExpandedIdx] = useState(null)
    const [copiedIdx, setCopiedIdx] = useState(null)

    function handleCopy(text, idx) {
        navigator.clipboard.writeText(text)
        setCopiedIdx(idx)
        setTimeout(() => setCopiedIdx(null), 2000)
    }

    useEffect(() => {
        // inject print CSS once
        if (!document.getElementById("report-print-css")) {
            const style = document.createElement("style")
            style.id = "report-print-css"
            style.textContent = PRINT_CSS
            document.head.appendChild(style)
        }

        if (!report) {
            async function fetchSession() {
                try {
                    const res = await api.get(`/voice-interview/session/${id}`)
                    const s   = res.data.session
                    setReport({
                        overallScore:    s.overallScore,
                        overallFeedback: s.overallFeedback,
                        totalQuestions:  s.totalQuestions,
                        answeredCount:   s.answeredCount,
                        answers:         s.answers,
                        questions:       s.questions,
                        completedAt:     s.completedAt,
                    })
                } catch {
                    navigate("/dashboard")
                } finally {
                    setLoading(false)
                }
            }
            fetchSession()
        }
    }, [])

    function handlePrint() {
        window.print()
    }

    // ── Loading ───────────────────────────────────────────────────────────────
    if (loading) return (
        <div className="min-h-screen bg-[#faf8f5] text-[#2c2420] flex items-center justify-center font-medium">
            <div className="text-center">
                <svg className="w-9 h-9 text-[#2c2420] animate-spin mx-auto mb-4"
                    fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10"
                        stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <p className="text-[#5c4e44] text-sm">Loading report…</p>
            </div>
        </div>
    )

    if (!report) return null

    const skipped   = (report.totalQuestions || 0) - (report.answeredCount || 0)
    const avgScore  = report.answers?.length
        ? Math.round(report.answers.reduce((s, a) => s + (a.score || 0), 0) / report.answers.length * 10) / 10
        : 0

    return (
        <div className="min-h-screen text-[#2c2420] print-page relative overflow-hidden" ref={reportRef}>
            <AnimatedBackground />

            {/* ── Floating Sticky Nav ── */}
            <div className=" no-print sticky top-6 z-50 flex justify-center px-3 mb-4">
                <div className="bg-white/80 backdrop-blur-xl border border-[#e8e0d6] shadow-lg rounded-full px-4 py-2.5 flex items-center gap-5 max-w-5xl w-full justify-between">
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="group flex items-center gap-2 text-[#5c4e44] hover:text-[#2c2420] text-sm font-medium transition-all duration-200"
                    >
                        <div className="bg-[#f0ece6] group-hover:bg-[#e8e0d6] p-1.5 rounded-full transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                        </div>
                        <span className="hidden sm:inline">Dashboard</span>
                    </button>

                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-[#d4c9b8] flex items-center justify-center text-[#2c2420] shadow-sm">
                            <Brain className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-[#2c2420] tracking-tight">
                            Session Report
                        </span>
                    </div>

                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-2 text-sm bg-[#8B5E3C] hover:bg-[#7a5234] text-white px-5 py-2 rounded-full transition-all duration-300 shadow-md shadow-[#8b5e3c]/20 hover:shadow-lg hover:-translate-y-0.5"
                    >
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">Save PDF</span>
                        <span className="sm:hidden">Save</span>
                    </button>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-5 py-10 space-y-8 relative z-10">

                {/* ── Print header (hidden on screen) ── */}
                <div className="hidden print:block mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">Interview Performance Report</h1>
                    {report.completedAt && (
                        <p className="text-gray-500 text-sm mt-1">{formatDate(report.completedAt)}</p>
                    )}
                </div>

                {/* ── Hero score card ── */}
                <div className="print-card bg-white/90 backdrop-blur-xl border border-[#e8e0d6] rounded-2xl p-8 shadow-md">
                    <div className="flex flex-col sm:flex-row items-center gap-8">

                        {/* Gauge */}
                        <div className="flex-shrink-0">
                            <ScoreGauge score={report.overallScore ?? 0} />
                            <div className="text-center mt-1">
                                <span className={`inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${overallBadgeClass(report.overallScore)}`}>
                                    {overallLabel(report.overallScore)}
                                </span>
                            </div>
                        </div>

                        {/* Stats + feedback */}
                        <div className="flex-1 min-w-0 text-center sm:text-left">
                            <h2 className="text-xl font-bold text-[#2c2420] mb-3">Overall Performance</h2>

                            {/* Stat pills */}
                            <div className="flex flex-wrap justify-center sm:justify-start gap-3 mb-4">
                                {[
                                    { label: "Questions", value: report.totalQuestions },
                                    { label: "Answered",  value: report.answeredCount, color: "text-emerald-600" },
                                    { label: "Avg Score", value: `${avgScore}/10`,    color: "text-[#2c2420]" },
                                    ...(skipped > 0 ? [{ label: "Skipped", value: skipped, color: "text-[#8b7a66]" }] : [])
                                ].map(({ label, value, color }) => (
                                    <div key={label}
                                        className="bg-[#faf8f5] border border-[#e8e0d6] rounded-xl px-4 py-2 text-center shadow-sm">
                                        <p className={`text-lg font-bold ${color || "text-[#2c2420]"}`}>{value}</p>
                                        <p className="text-[10px] text-[#8b7a66] uppercase tracking-wide">{label}</p>
                                    </div>
                                ))}
                            </div>

                            <p className="text-[#5c4e44] text-sm leading-relaxed print-text-mid">
                                {report.overallFeedback}
                            </p>

                            {report.completedAt && (
                                <p className="text-[11px] text-[#b8a99a] mt-3 print-text-muted">
                                    Completed {formatDate(report.completedAt)}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* ── Question breakdown ── */}
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <svg className="w-4 h-4 text-[#8b7a66]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <h2 className="text-base font-semibold text-[#2c2420]">Question Breakdown</h2>
                        <span className="ml-auto text-xs text-[#8b7a66] no-print">Click a card to expand</span>
                    </div>

                    <div className="space-y-4">
                        {report.answers.map((answer, i) => {
                            const question   = report.questions?.find(q => q.index === answer.questionIndex)
                            const isExpanded = expandedIdx === i
                            const score      = answer.score ?? 0

                            return (
                                <motion.div key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className={`print-card border rounded-2xl overflow-hidden transition-all duration-200 shadow-sm hover:shadow-md ${scoreBg(score)}`}>

                                    {/* Collapsed header — always visible */}
                                    <button
                                        className="w-full text-left px-5 py-4 flex items-start gap-4 no-print"
                                        onClick={() => setExpandedIdx(isExpanded ? null : i)}
                                    >
                                        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-white/60 border border-[#d4c9b8] flex items-center justify-center text-[#5c4e44] text-xs font-bold mt-0.5">
                                            {i + 1}
                                        </span>

                                        <div className="flex-1 min-w-0">
                                            <span className={`text-[9px] uppercase tracking-widest font-semibold mb-0.5 block ${
                                                question?.type === "technical" ? "text-sky-600" : "text-violet-600"
                                            }`}>
                                                {question?.type || "question"}
                                            </span>
                                            <p className="text-[#2c2420] text-sm font-medium leading-snug line-clamp-2">
                                                {question?.question || `Question ${answer.questionIndex + 1}`}
                                            </p>
                                            <ScoreBar score={score} />
                                        </div>

                                        <svg
                                            className={`flex-shrink-0 w-4 h-4 text-[#8b7a66] mt-1 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                                            fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {/* Print-always-visible header */}
                                    <div className="hidden print:flex px-5 py-4 items-start gap-4">
                                        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 border border-gray-300 flex items-center justify-center text-gray-600 text-xs font-bold mt-0.5">
                                            {i + 1}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                            <span className="text-[9px] uppercase tracking-widest font-semibold mb-0.5 block text-gray-500">
                                                {question?.type || "question"}
                                            </span>
                                            <p className="text-gray-900 text-sm font-medium leading-snug">
                                                {question?.question || `Question ${answer.questionIndex + 1}`}
                                            </p>
                                            <ScoreBar score={score} />
                                        </div>
                                        <span className={`text-lg font-extrabold tabular-nums ${scoreColor(score)}`}>
                                            {score}/10
                                        </span>
                                    </div>

                                    {/* Expanded details */}
                                    {(isExpanded) && (
                                        <div className="px-5 pb-5 space-y-3 border-t border-[#e8e0d6]/50">
                                            <div className="pt-4 space-y-3">

                                                {/* Your answer */}
                                                <div className="print-section-bg bg-white/60 rounded-xl p-4 border border-[#e8e0d6]/50">
                                                    <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#8b7a66] mb-2">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#2c2420] inline-block" />
                                                        Your Answer
                                                    </p>
                                                    <p className="text-[#5c4e44] text-sm leading-relaxed print-text-mid">
                                                        {answer.transcript
                                                            ? answer.transcript
                                                            : <span className="italic text-[#8b7a66]">No answer provided.</span>
                                                        }
                                                    </p>
                                                </div>

                                                {/* AI Feedback */}
                                                <div className="print-section-bg bg-white/60 rounded-xl p-4 border border-[#e8e0d6]/50">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#8b7a66]">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 inline-block" />
                                                            AI Feedback
                                                        </p>
                                                        {answer.feedback && (
                                                            <button 
                                                                onClick={(e) => { e.stopPropagation(); handleCopy(answer.feedback, i) }}
                                                                className="text-xs bg-[#f0ece6] hover:bg-[#e8e0d6] text-[#5c4e44] px-2 py-1 rounded transition-colors"
                                                            >
                                                                {copiedIdx === i ? "Copied!" : "Copy"}
                                                            </button>
                                                        )}
                                                    </div>
                                                    <p className="text-[#5c4e44] text-sm leading-relaxed print-text-mid">
                                                        {answer.feedback || "No feedback available."}
                                                    </p>
                                                </div>

                                                {/* Model answer */}
                                                {question?.idealAnswer && (
                                                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                                                        <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-emerald-700 mb-2">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                                                            Model Answer
                                                        </p>
                                                        <p className="text-[#5c4e44] text-sm leading-relaxed print-text-mid">
                                                            {question.idealAnswer}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Print — always show all detail */}
                                    <div className="hidden print:block px-5 pb-5 space-y-3 border-t border-gray-200">
                                        <div className="pt-4 space-y-3">
                                            <div className="bg-gray-50 rounded-xl p-4">
                                                <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">Your Answer</p>
                                                <p className="text-gray-700 text-sm leading-relaxed">
                                                    {answer.transcript || "No answer provided."}
                                                </p>
                                            </div>
                                            <div className="bg-gray-50 rounded-xl p-4">
                                                <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">AI Feedback</p>
                                                <p className="text-gray-700 text-sm leading-relaxed">
                                                    {answer.feedback || "No feedback available."}
                                                </p>
                                            </div>
                                            {question?.idealAnswer && (
                                                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                                                    <p className="text-[10px] uppercase tracking-wider text-emerald-700 mb-1">Model Answer</p>
                                                    <p className="text-gray-700 text-sm leading-relaxed">{question.idealAnswer}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>

                {/* ── Actions ── */}
                <div className="no-print flex gap-3 pb-12">
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="flex-1 bg-white hover:bg-[#faf8f5] text-[#2c2420] py-3 rounded-xl text-sm font-medium transition-colors border border-[#e8e0d6] shadow-sm"
                    >
                        Dashboard
                    </button>
                    <button
                        onClick={handlePrint}
                        className="flex items-center justify-center gap-2 px-6 bg-white hover:bg-[#faf8f5] text-[#2c2420] py-3 rounded-xl text-sm font-medium transition-colors border border-[#e8e0d6] shadow-sm"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Download PDF
                    </button>
                    <button
                        onClick={() => navigate(`/interview/${id}`)}
                        className="flex-1 bg-[#2c2420] hover:bg-[#4a3c34] text-white py-3 rounded-xl text-sm font-medium transition-colors shadow-md"
                    >
                        Practice Again
                    </button>
                </div>
            </div>
        </div>
    )
}
