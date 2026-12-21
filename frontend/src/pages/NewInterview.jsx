import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Rocket, FileText, Upload, CircleCheckBig } from "lucide-react"
import api from "../services/api"
import AnimatedBackground from "../components/AnimatedBackground"

export default function NewInterview() {
    const navigate = useNavigate()

    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const [resumeFile, setResumeFile] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [isDragging, setIsDragging] = useState(false)

    function handleDragOver(e) {
        e.preventDefault()
        setIsDragging(true)
    }

    function handleDragLeave(e) {
        e.preventDefault()
        setIsDragging(false)
    }

    function handleDrop(e) {
        e.preventDefault()
        setIsDragging(false)
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            if(e.dataTransfer.files[0].type === "application/pdf") {
                setResumeFile(e.dataTransfer.files[0])
            } else {
                setError("Only PDF files are allowed.")
            }
        }
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setError("")

        if (!resumeFile) {
            setError("Please upload your resume PDF.")
            return
        }

        setLoading(true)

        try {
            const formData = new FormData()
            formData.append("resume", resumeFile)
            formData.append("jobDescription", jobDescription)
            formData.append("selfDescription", selfDescription)

            const res = await api.post("/interview", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            })

            navigate(`/interview/${res.data.interviewReport._id}`)
        } catch (err) {
            setError(err.response?.data?.message || "Failed to generate report.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen text-[#2c2420] relative overflow-hidden flex flex-col">
            <AnimatedBackground />

            {/* Navbar */}
            <nav className="relative border-b border-[#e8e0d6] bg-white/80 backdrop-blur-md px-4 sm:px-6 py-4 sticky top-0 z-40">
                <div className="w-full max-w-5xl mx-auto flex items-center gap-4">
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="group flex items-center gap-2 text-[#5c4e44] hover:text-[#2c2420] transition-all duration-200"
                    >
                        <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span className="text-sm font-medium">Back</span>
                    </button>
                    <div className="h-6 w-px bg-[#e8e0d6]"></div>
                    <h1 className="text-lg font-semibold text-[#2c2420]">New Interview</h1>
                </div>
            </nav>

            <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 z-10">
                {/* Header Card */}
                <div className="bg-white/80 backdrop-blur-xl border border-[#e8e0d6] rounded-3xl p-6 sm:p-8 mb-8 shadow-xl text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#e8e0d6] text-[#5c4e44] rounded-full text-xs font-medium mb-4">
                        <Rocket className="w-4 h-4" /> Generate Your Report
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-[#2c2420] tracking-tight mb-3">
                        Interview Report Generator
                    </h2>
                    <p className="text-[#5c4e44] text-sm max-w-2xl mx-auto">
                        Upload your resume and we'll generate tailored questions, skill gaps, and a preparation plan.
                    </p>
                </div>

                {/* Form Card */}
                <div className="bg-white/90 backdrop-blur-xl border border-[#e8e0d6] rounded-3xl p-6 sm:p-8 shadow-xl">
                    {error && (
                        <div className="bg-rose-50 border border-rose-200 text-rose-600 text-sm rounded-xl px-4 py-3 mb-6 flex items-center gap-3">
                            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Resume Upload */}
                        <div>
                            <label className="text-sm font-medium text-[#2c2420] mb-2 block">
                                Resume (PDF)
                            </label>
                            <div className="relative">
                                <input
                                    type="file"
                                    accept=".pdf"
                                    onChange={(e) => setResumeFile(e.target.files[0])}
                                    className="hidden"
                                    id="resume-upload"
                                />
                                <label
                                    htmlFor="resume-upload"
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                    className={`flex items-center gap-4 bg-[#faf8f5] border-2 border-dashed rounded-2xl px-5 py-5 cursor-pointer transition-all duration-200 ${
                                        isDragging ? "border-[#2c2420] bg-[#f0ece6]" :
                                        resumeFile 
                                            ? "border-[#8b7a66] hover:border-[#5c4e44]" 
                                            : "border-[#e8e0d6] hover:border-[#d4c9b8]"
                                    }`}
                                >
                                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                                        resumeFile 
                                            ? "bg-[#d4c9b8] text-[#2c2420]" 
                                            : "bg-[#e8e0d6] text-[#5c4e44]"
                                    }`}>
                                        {resumeFile ? <CircleCheckBig className="w-6 h-6" /> : <Upload className="w-6 h-6" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-[#2c2420] truncate">
                                            {resumeFile ? resumeFile.name : (isDragging ? "Drop your PDF here" : "Click to upload or drag & drop resume PDF")}
                                        </p>
                                        <p className="text-xs text-[#8b7a66]">
                                            {resumeFile ? `${(resumeFile.size / 1024).toFixed(1)} KB` : "PDF files only"}
                                        </p>
                                    </div>
                                    {resumeFile && (
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault()
                                                setResumeFile(null)
                                                document.getElementById('resume-upload').value = ''
                                            }}
                                            className="text-[#8b7a66] hover:text-rose-500 transition-colors p-1"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    )}
                                </label>
                            </div>
                        </div>

                        {/* Job Description */}
                        <div>
                            <label className="text-sm font-medium text-[#2c2420] mb-2 block">
                                Job Description
                            </label>
                            <div className="relative">
                                <textarea
                                    value={jobDescription}
                                    onChange={(e) => setJobDescription(e.target.value)}
                                    required
                                    rows={5}
                                    placeholder="Paste the job description here..."
                                    className="w-full bg-[#faf8f5] text-[#2c2420] rounded-2xl px-5 py-4 text-sm border border-[#e8e0d6] focus:border-[#d4c9b8] focus:ring-2 focus:ring-[#d4c9b8]/50 focus:outline-none transition-all resize-none placeholder:text-[#b8a99a]"
                                />
                                <div className="absolute bottom-3 right-3 text-xs text-[#8b7a66]">
                                    {jobDescription.length} characters
                                </div>
                            </div>
                        </div>

                        {/* Self Description */}
                        <div>
                            <label className="text-sm font-medium text-[#2c2420] mb-2 block">
                                About Yourself
                            </label>
                            <div className="relative">
                                <textarea
                                    value={selfDescription}
                                    onChange={(e) => setSelfDescription(e.target.value)}
                                    required
                                    rows={3}
                                    placeholder="Brief intro about yourself, your experience, and goals..."
                                    className="w-full bg-[#faf8f5] text-[#2c2420] rounded-2xl px-5 py-4 text-sm border border-[#e8e0d6] focus:border-[#d4c9b8] focus:ring-2 focus:ring-[#d4c9b8]/50 focus:outline-none transition-all resize-none placeholder:text-[#b8a99a]"
                                />
                                <div className="absolute bottom-3 right-3 text-xs text-[#8b7a66]">
                                    {selfDescription.length} characters
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#2c2420] hover:bg-[#4a3c34] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-2xl text-sm transition-all duration-200 shadow-lg shadow-[#2c2420]/20 hover:shadow-[#2c2420]/30 hover:-translate-y-0.5"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-3">
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Generating report... this may take a moment
                                </span>
                            ) : (
                                <span className="flex items-center justify-center gap-2">
                                    <span>Generate Report</span>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </span>
                            )}
                        </button>

                        {/* Form Footer */}
                        <div className="flex items-center justify-center gap-4 pt-2">
                            <div className="flex items-center gap-2 text-xs text-[#8b7a66]">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#8b7a66]"></span>
                                Secure upload
                            </div>
                            <div className="flex items-center gap-2 text-xs text-[#8b7a66]">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#5c4e44]"></span>
                                AI-powered analysis
                            </div>
                            <div className="flex items-center gap-2 text-xs text-[#8b7a66]">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#2c2420]"></span>
                                Instant feedback
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}