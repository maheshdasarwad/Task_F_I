import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { FileText, Brain, BarChart3, ClipboardList, Mic, Download, Target, Lightbulb, Check, Calendar } from "lucide-react"
import api from "../services/api"
import AnimatedBackground from "../components/AnimatedBackground"

export default function InterviewReport() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [report, setReport] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [activeTab, setActiveTab] = useState("technical")
    const [downloadingResume, setDownloadingResume] = useState(false)

    useEffect(() => {
        async function fetchReport() {
            try {
                const res = await api.get(`/interview/report/${id}`)
                setReport(res.data.interviewReport)
            } catch (err) {
                setError("Failed to load report.")
            } finally {
                setLoading(false)
            }
        }
        fetchReport()
    }, [id])

    async function handleDownloadResume() {
        setDownloadingResume(true)
        try {
            const res = await api.post(`/interview/resume/pdf/${id}`, {}, {
                responseType: "blob"
            })
            const url = window.URL.createObjectURL(new Blob([res.data]))
            const a = document.createElement("a")
            a.href = url
            a.download = `resume_${id}.pdf`
            a.click()
            window.URL.revokeObjectURL(url)
        } catch (err) {
            alert("Failed to download resume.")
        } finally {
            setDownloadingResume(false)
        }
    }

    function getSeverityColor(severity) {
        if (severity === "high") return "bg-rose-50 text-rose-600 border-rose-200"
        if (severity === "medium") return "bg-amber-50 text-amber-600 border-amber-200"
        return "bg-emerald-50 text-emerald-600 border-emerald-200"
    }

    function getScoreColor(score) {
        if (score >= 75) return "text-emerald-600"
        if (score >= 50) return "text-amber-600"
        return "text-rose-600"
    }

    const tabs = [
        { key: "technical", label: "Technical Questions", icon: <FileText className="w-4 h-4" /> },
        { key: "behavioral", label: "Behavioral Questions", icon: <Brain className="w-4 h-4" /> },
        { key: "gaps", label: "Skill Gaps", icon: <BarChart3 className="w-4 h-4" /> },
        { key: "plan", label: "Prep Plan", icon: <ClipboardList className="w-4 h-4" /> }
    ]

    if (loading) return (
        <div className="min-h-screen bg-[#faf8f5] text-[#2c2420] flex items-center justify-center font-medium">
            <div className="text-center">
                <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#d4c9b8] border-r-transparent"></div>
                <p className="mt-4 text-[#5c4e44]">Loading your interview report...</p>
            </div>
        </div>
    )

    if (error) return (
        <div className="min-h-screen bg-[#faf8f5] text-[#2c2420] flex items-center justify-center font-medium">
            <div className="bg-rose-50 border border-rose-200 rounded-xl px-6 py-4 max-w-md">
                <p className="text-rose-600">{error}</p>
            </div>
        </div>
    )

    return (
        <div className="min-h-screen text-[#2c2420] relative overflow-hidden flex flex-col">
            <AnimatedBackground />

            {/* Navbar */}
            <nav className="relative border-b border-[#e8e0d6] bg-white/80 backdrop-blur-md px-4 sm:px-6 py-4 sticky top-0 z-40">
                <div className="max-w-6xl mx-auto flex items-center gap-4">
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="group flex items-center gap-2 text-[#5c4e44] hover:text-[#2c2420] transition-all duration-200"
                    >
                        <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span className="text-sm font-medium">Dashboard</span>
                    </button>
                    <div className="h-6 w-px bg-[#e8e0d6]"></div>
                    <h1 className="text-lg font-semibold text-[#2c2420] truncate">{report.title}</h1>
                </div>
            </nav>

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 z-10">

                {/* Header card */}
                <div className="bg-white/90 backdrop-blur-xl border border-[#e8e0d6] rounded-3xl p-6 sm:p-8 mb-8 shadow-xl">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="h-10 w-10 rounded-xl bg-[#e8e0d6] border border-[#d4c9b8] flex items-center justify-center text-[#2c2420]">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-bold text-[#2c2420] truncate">{report.title}</h2>
                            </div>
                            <p className="text-[#8b7a66] text-sm flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                Generated on {new Date(report.createdAt).toLocaleDateString("en-IN", {
                                    day: "numeric", month: "long", year: "numeric"
                                })}
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            <div className="flex items-center gap-4 bg-[#faf8f5] rounded-xl px-4 py-2.5 border border-[#e8e0d6]">
                                <div className="text-center">
                                    <span className={`text-3xl font-bold ${getScoreColor(report.matchScore)}`}>
                                        {report.matchScore}%
                                    </span>
                                    <p className="text-[#8b7a66] text-xs">Match Score</p>
                                </div>
                                <div className="h-12 w-px bg-[#e8e0d6]"></div>
                                <div className="flex flex-col items-start">
                                    <div className="flex items-center gap-1.5">
                                        <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                                        <span className="text-xs text-[#5c4e44]">Technical</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="h-2 w-2 rounded-full bg-sky-400"></span>
                                        <span className="text-xs text-[#5c4e44]">Behavioral</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex flex-col gap-2">
                                <button
                                    onClick={() => navigate(`/interview/${id}/session`)}
                                    className="inline-flex items-center justify-center gap-2 bg-[#2c2420] hover:bg-[#4a3c34] text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-[#2c2420]/20 hover:shadow-[#2c2420]/30 hover:-translate-y-0.5"
                                >
                                    <Mic className="w-4 h-4" /> Start Voice Interview
                                </button>
                                <button
                                    onClick={handleDownloadResume}
                                    disabled={downloadingResume}
                                    className="bg-white hover:bg-[#faf8f5] disabled:opacity-50 text-[#2c2420] text-sm font-medium px-5 py-2.5 rounded-xl transition-all border border-[#e8e0d6]"
                                >
                                    {downloadingResume ? (
                                        <span className="flex items-center gap-2">
                                            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-[#2c2420] border-r-transparent"></span>
                                            Generating...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            <Download className="w-4 h-4" /> Download Resume
                                        </span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="bg-white/90 backdrop-blur-xl border border-[#e8e0d6] rounded-2xl p-1.5 mb-8 shadow-sm">
                    <div className="flex flex-wrap gap-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key)}
                                className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 text-sm py-2.5 rounded-xl transition-all duration-200 font-medium ${
                                    activeTab === tab.key
                                        ? "bg-[#2c2420] text-white shadow-md shadow-[#2c2420]/10"
                                        : "text-[#5c4e44] hover:text-[#2c2420] hover:bg-[#faf8f5]"
                                }`}
                            >
                                <span>{tab.icon}</span>
                                <span className="hidden sm:inline">{tab.label}</span>
                                <span className="sm:hidden">{tab.key.charAt(0).toUpperCase() + tab.key.slice(1)}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Technical Questions */}
                {activeTab === "technical" && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-semibold text-[#2c2420]">Technical Questions</h3>
                            <span className="text-sm text-[#8b7a66]">{report.technicalQuestions.length} questions</span>
                        </div>
                        {report.technicalQuestions.map((q, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                                <QuestionCard index={i + 1} {...q} />
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Behavioral Questions */}
                {activeTab === "behavioral" && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-semibold text-[#2c2420]">Behavioral Questions</h3>
                            <span className="text-sm text-[#8b7a66]">{report.behavioralQuestions.length} questions</span>
                        </div>
                        {report.behavioralQuestions.map((q, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                                <QuestionCard index={i + 1} {...q} />
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Skill Gaps */}
                {activeTab === "gaps" && (
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-[#2c2420]">Identified Skill Gaps</h3>
                            <span className="text-sm text-[#8b7a66]">{report.skillGaps.length} gaps</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {report.skillGaps.map((gap, i) => (
                                <div
                                    key={i}
                                    className={`border rounded-xl px-5 py-4 flex items-center justify-between transition-all hover:-translate-y-0.5 shadow-sm ${getSeverityColor(gap.severity)}`}
                                >
                                    <span className="text-sm font-medium">{gap.skill}</span>
                                    <span className={`text-xs capitalize px-2.5 py-0.5 rounded-full bg-white/50 ${getSeverityColor(gap.severity)}`}>
                                        {gap.severity}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Prep Plan */}
                {activeTab === "plan" && (
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-[#2c2420]">Preparation Plan</h3>
                            <span className="text-sm text-[#8b7a66]">{report.preparationPlan.length} days</span>
                        </div>
                        <div className="space-y-4">
                            {report.preparationPlan.map((day) => (
                                <div key={day.day} className="bg-white/90 backdrop-blur-xl border border-[#e8e0d6] rounded-2xl p-6 shadow-sm hover:border-[#d4c9b8] transition-all">
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className="flex-shrink-0">
                                            <div className="h-12 w-12 rounded-xl bg-[#2c2420] flex items-center justify-center text-white font-bold text-sm shadow-md">
                                                {day.day}
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-[#2c2420] font-semibold text-lg">{day.focus}</h4>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-xs text-[#8b7a66]">{day.tasks.length} tasks</span>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <span className="text-xs text-[#8b7a66]">Day {day.day}</span>
                                        </div>
                                    </div>
                                    <ul className="space-y-2">
                                        {day.tasks.map((task, i) => (
                                            <li key={i} className="flex items-start gap-3 text-[#5c4e44] text-sm hover:text-[#2c2420] transition-colors group">
                                                <span className="text-[#d4c9b8] mt-0.5 group-hover:text-[#8b7a66]">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                </span>
                                                <span>{task}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

function QuestionCard({ index, question, intention, answer }) {
    const [open, setOpen] = useState(false)
    const [copied, setCopied] = useState(false)

    function handleCopy(e) {
        e.stopPropagation()
        navigator.clipboard.writeText(answer)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="bg-white/90 backdrop-blur-xl border border-[#e8e0d6] rounded-2xl p-5 shadow-sm hover:border-[#d4c9b8] transition-all duration-200">
            <button
                onClick={() => setOpen(!open)}
                className="w-full text-left"
            >
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1 min-w-0">
                        <div className="flex-shrink-0">
                            <div className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                                open ? "bg-[#2c2420] text-white" : "bg-[#e8e0d6] text-[#5c4e44] border border-[#d4c9b8]"
                            }`}>
                                {index}
                            </div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[#2c2420] text-sm font-medium">{question}</p>
                            {open && (
                                <div className="mt-4 space-y-3 border-t border-[#e8e0d6] pt-4">
                                    <div>
                                        <p className="text-xs text-[#8b7a66] font-medium uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                                            <Target className="w-3 h-3" /> Interviewer's Intention
                                        </p>
                                        <p className="text-[#5c4e44] text-sm leading-relaxed">{intention}</p>
                                    </div>
                                    <div>
                                        <div className="flex items-center justify-between mb-1.5">
                                            <p className="text-xs text-[#8b7a66] font-medium uppercase tracking-wider flex items-center gap-1.5">
                                                <Lightbulb className="w-3 h-3" /> How to Answer
                                            </p>
                                            <button 
                                                onClick={handleCopy}
                                                className="text-xs bg-[#f0ece6] hover:bg-[#e8e0d6] text-[#5c4e44] px-2 py-1 rounded transition-colors"
                                            >
                                                {copied ? "Copied!" : "Copy"}
                                            </button>
                                        </div>
                                        <p className="text-[#5c4e44] text-sm leading-relaxed">{answer}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex-shrink-0 ml-2">
                        <span className={`text-xs font-medium px-3 py-1 rounded-full transition-all ${
                            open 
                                ? "bg-[#e8e0d6] text-[#2c2420] border border-[#d4c9b8]" 
                                : "bg-[#faf8f5] text-[#8b7a66] border border-[#e8e0d6]"
                        }`}>
                            {open ? "Hide" : "Show"}
                        </span>
                    </div>
                </div>
            </button>
        </div>
    )
}