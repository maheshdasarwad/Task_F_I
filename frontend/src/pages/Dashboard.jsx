import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Target, Brain, Star, Rocket, MessageSquare, Mic, BarChart3, TrendingUp, User, Lightbulb, Mail, MapPin, Globe, Bot } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import api from "../services/api"
import AnimatedBackground from "../components/AnimatedBackground"

export default function Dashboard() {
    const { user, logout, updateUser } = useAuth()
    const navigate = useNavigate()

    const [reports, setReports] = useState([])
    const [sessions, setSessions] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [isProfileOpen, setIsProfileOpen] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [editUsername, setEditUsername] = useState("")
    const [editEmail, setEditEmail] = useState("")
    const [updateLoading, setUpdateLoading] = useState(false)

    const handleEditClick = () => {
        setEditUsername(user?.username || "")
        setEditEmail(user?.email || "")
        setIsEditing(true)
    }

    const handleUpdateProfile = async () => {
        setUpdateLoading(true)
        try {
            const res = await api.put("/auth/profile", {
                username: editUsername,
                email: editEmail
            })
            if (updateUser) updateUser(res.data.user)
            setIsEditing(false)
        } catch (err) {
            alert(err.response?.data?.message || "Failed to update profile")
        } finally {
            setUpdateLoading(false)
        }
    }

    useEffect(() => {
        async function fetchData() {
            try {
                const [resReports, resSessions] = await Promise.all([
                    api.get("/interview"),
                    api.get("/voice-interview/sessions").catch(() => ({ data: { sessions: [] } }))
                ])
                setReports(resReports.data.interviewReports)
                setSessions(resSessions.data.sessions)
            } catch (err) {
                setError("Failed to load reports.")
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    function getScoreColor(score) {
        if (score >= 75) return "text-emerald-600"
        if (score >= 50) return "text-amber-600"
        return "text-rose-600"
    }

    return (
        <div className="min-h-screen bg-[#faf8f5] relative overflow-hidden">
            <AnimatedBackground />

            {/* Navbar */}
            <header className="relative bg-white/80 backdrop-blur-md border-b border-[#e8e0d6] px-4 sm:px-8 py-4 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-[#d4c9b8] flex items-center justify-center text-[#2c2420]">
                            <Brain className="w-6 h-6" />
                        </div>
                        <h1 className="text-xl font-semibold text-[#2c2420] tracking-tight">
                            Placify
                        </h1>
                    </div>

                    {/* Center Links */}
                    <nav className="hidden md:flex items-center gap-8">
                        <a href="#how-to-use" className="text-sm text-[#5c4e44] hover:text-[#2c2420] transition-colors font-medium">
                            How to use
                        </a>
                        <a href="#features" className="text-sm text-[#5c4e44] hover:text-[#2c2420] transition-colors font-medium">
                            Features
                        </a>
                        <a href="#contact" className="text-sm text-[#5c4e44] hover:text-[#2c2420] transition-colors font-medium">
                            Contact
                        </a>
                        <button onClick={() => navigate("/about")} className="text-sm text-[#5c4e44] hover:text-[#2c2420] transition-colors font-medium">
                            About us
                        </button>
                    </nav>

                    {/* User Profile */}
                    <div className="flex items-center gap-4">
                        <span className="hidden sm:inline text-sm text-[#5c4e44] font-medium">
                            Welcome, {user?.username}
                        </span>
                        <button
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className="relative h-11 w-11 rounded-full bg-[#d4c9b8] flex items-center justify-center text-[#2c2420] font-semibold hover:ring-2 hover:ring-[#b8a99a] transition-all"
                        >
                            {user?.username?.[0]?.toUpperCase() || "U"}
                        </button>
                    </div>
                </div>
            </header>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
                {/* Hero Section - Split Layout */}
                <motion.section 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="grid lg:grid-cols-2 gap-12 items-start mb-20"
                >
                    {/* Left Side */}
                    <div className="space-y-8">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#e8e0d6] rounded-full text-[#5c4e44] text-sm font-medium mb-4">
                                <Star className="w-4 h-4" /> AI-Powered Interview Platform
                            </div>
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 gold-shimmer-text pb-2">
                                Ace Your Next Interview
                            </h1>
                            <p className="text-lg text-[#5c4e44] leading-relaxed">
                                Practice with AI-powered mock interviews, get instant feedback, 
                                and track your progress with detailed performance analytics. 
                                Perfect your responses and boost your confidence.
                            </p>
                        </div>

                        {/* CTA Button */}
                        <button
                            onClick={() => navigate("/interview/new")}
                            className="inline-flex items-center justify-center gap-2 bg-[#2c2420] hover:bg-[#4a3c34] text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-lg shadow-[#2c2420]/20 hover:shadow-[#2c2420]/30 hover:-translate-y-0.5"
                        >
                            <Rocket className="w-5 h-5" /> Start Interview
                        </button>

                        
                    </div>

                    {/* Right Side - Image */}
                    <div className="lg:sticky lg:top-28">
                        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#e8e0d6]">
                            <img
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
                                alt="AI Interview Illustration"
                                className="w-full h-auto object-cover aspect-[4/3]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2c2420]/20 to-transparent" />
                            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                                <p className="text-sm font-medium text-[#2c2420] flex items-center gap-2">
                                    <MessageSquare className="w-4 h-4" /> AI-powered interview practice
                                </p>
                                <p className="text-xs text-[#5c4e44]">
                                    Realistic scenarios, instant feedback
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.section>

                <motion.section 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid lg:grid-cols-2 gap-8 mb-20"
                >
                    {/* Performance Overview (Visual Stats) */}
                    <div>
                        <div className="bg-white rounded-2xl p-6 border border-[#e8e0d6] shadow-sm h-full">
                            <h3 className="text-sm font-semibold text-[#5c4e44] uppercase tracking-wider mb-6">
                                Performance Overview
                            </h3>
                            {reports.length > 0 ? (
                                <div className="space-y-4">
                                    <div className="flex items-end gap-3 h-32 border-b border-[#e8e0d6] pb-2">
                                        {reports.slice(0, 7).reverse().map((r, i) => (
                                            <div key={i} className="flex-1 flex flex-col items-center justify-end gap-2 group">
                                                <div 
                                                    className="w-full bg-[#d4c9b8] group-hover:bg-[#8b7a66] rounded-t-sm transition-colors relative"
                                                    style={{ height: `${Math.max(r.matchScore, 5)}%` }}
                                                >
                                                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity bg-[#2c2420] text-white px-1.5 py-0.5 rounded">
                                                        {r.matchScore}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-between text-xs text-[#b8a99a] uppercase font-medium">
                                        <span>Older</span>
                                        <span>Recent</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="h-40 flex items-center justify-center text-[#8b7a66] text-sm">
                                    No data available. Take an interview to see your stats!
                                </div>
                            )}
                        </div>
                    </div>

                    <div>
                        {/* Recent Reports List */}
                        {!loading && reports.length > 0 ? (
                            <div className="bg-white rounded-2xl p-6 border border-[#e8e0d6] shadow-sm h-full">
                                <h3 className="text-sm font-semibold text-[#5c4e44] uppercase tracking-wider mb-4">
                                    Recent Reports
                                </h3>
                                <div className="space-y-3">
                                    {reports.slice(0, 3).map((report) => {
                                        const session = sessions.find(s => s.interviewReport?._id === report._id)
                                        return (
                                        <div
                                            key={report._id}
                                            className="group flex items-center justify-between p-3 rounded-xl bg-[#faf8f5] hover:bg-[#f0ece6] transition-all"
                                        >
                                            <div 
                                                className="flex-1 min-w-0 cursor-pointer"
                                                onClick={() => navigate(`/interview/${report._id}`)}
                                            >
                                                <p className="text-sm font-medium text-[#2c2420] truncate group-hover:text-[#8b7a66] transition-colors">
                                                    {report.title}
                                                </p>
                                                <p className="text-xs text-[#b8a99a]">
                                                    {new Date(report.createdAt).toLocaleDateString("en-IN", {
                                                        day: "numeric", month: "short", year: "numeric"
                                                    })}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-4 ml-4">
                                                <div 
                                                    className="flex items-center gap-2 cursor-pointer"
                                                    onClick={() => navigate(`/interview/${report._id}`)}
                                                >
                                                    <span className={`text-xl font-bold ${getScoreColor(report.matchScore)}`}>
                                                        {report.matchScore}%
                                                    </span>
                                                </div>
                                                {session && session.status === "completed" && (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            navigate(`/session/${session._id}/report`)
                                                        }}
                                                        className="text-xs bg-[#2c2420] text-white px-3 py-1.5 rounded-lg hover:bg-[#4a3c34] transition-colors whitespace-nowrap shadow-sm"
                                                    >
                                                        Session Report
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    )})}
                                    {reports.length > 3 && (
                                        <button
                                            onClick={() => navigate("/reports")}
                                            className="text-sm text-[#8b7a66] hover:text-[#2c2420] font-medium transition-colors"
                                        >
                                            View all {reports.length} reports →
                                        </button>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white rounded-2xl p-6 border border-[#e8e0d6] shadow-sm h-full flex items-center justify-center">
                                <p className="text-[#8b7a66] text-sm">No recent reports</p>
                            </div>
                        )}
                    </div>
                </motion.section>


                {/* Features Section */}
                <motion.section 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    id="features" 
                    className="mb-20"
                >
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#2c2420] mb-3">
                            Powerful Features
                        </h2>
                        <p className="text-[#5c4e44] max-w-2xl mx-auto">
                            Everything you need to prepare for your dream job interview
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                icon: <Mic className="w-6 h-6" />,
                                title: "Realistic Mock Interviews",
                                description: "Experience real interview scenarios with AI-generated questions tailored to your role and industry.",
                                color: "bg-[#e8e0d6]"
                            },
                            {
                                icon: <BarChart3 className="w-6 h-6" />,
                                title: "Instant Feedback",
                                description: "Get detailed scores, actionable insights, and personalized recommendations to improve your performance.",
                                color: "bg-[#d4c9b8]"
                            },
                            {
                                icon: <TrendingUp className="w-6 h-6" />,
                                title: "Performance Tracking",
                                description: "Monitor your improvement over time with comprehensive analytics and progress reports.",
                                color: "bg-[#c4b8a8]"
                            }
                        ].map((feature, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                key={index}
                                className="group bg-white rounded-2xl p-8 border border-[#e8e0d6] hover:shadow-xl hover:border-[#d4c9b8] transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className={`h-14 w-14 rounded-xl ${feature.color} flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform`}>
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-[#2c2420] mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-[#5c4e44] leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* How to Use Section */}
                <motion.section 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    id="how-to-use" 
                    className="mb-20"
                >
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#2c2420] mb-3">
                            How It Works
                        </h2>
                        <p className="text-[#5c4e44] max-w-2xl mx-auto">
                            Get started in three simple steps
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        {/* Connection lines (desktop) */}
                        <div className="hidden md:block absolute top-1/2 left-[16.6%] right-[16.6%] h-0.5 bg-[#e8e0d6] -translate-y-1/2" />
                        
                        {[
                            {
                                step: "01",
                                title: "Create Profile",
                                description: "Set up your profile, choose your target role, and customize your interview preferences.",
                                icon: <User className="w-6 h-6" />
                            },
                            {
                                step: "02",
                                title: "Start Mock Interview",
                                description: "Begin your AI-powered interview session with realistic questions and scenarios.",
                                icon: <Mic className="w-6 h-6" />
                            },
                            {
                                step: "03",
                                title: "Get AI Feedback",
                                description: "Receive detailed feedback, scores, and actionable insights to improve your skills.",
                                icon: <MessageSquare className="w-6 h-6" />
                            }
                        ].map((step, index) => (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                key={index} 
                                className="relative"
                            >
                                <div className="bg-white rounded-2xl p-8 border border-[#e8e0d6] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative z-10">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="text-3xl font-bold text-[#d4c9b8]">
                                            {step.step}
                                        </span>
                                        <span className="text-[#2c2420]">{step.icon}</span>
                                    </div>
                                    <h3 className="text-xl font-semibold text-[#2c2420] mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-[#5c4e44] leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                

                {/* Contact Section */}
                <motion.section 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    id="contact" 
                    className="mb-20"
                >
                    <div className="bg-white rounded-3xl border border-[#e8e0d6] shadow-sm overflow-hidden">
                        <div className="grid md:grid-cols-2">
                            {/* Left - Contact Info */}
                            <div className="p-8 sm:p-12 bg-[#faf8f5]">
                                <h2 className="text-3xl font-bold text-[#2c2420] mb-3">
                                    Get in Touch
                                </h2>
                                <p className="text-[#5c4e44] mb-8">
                                    Have questions? We'd love to hear from you.
                                </p>
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-xl bg-[#e8e0d6] flex items-center justify-center text-[#2c2420]">
                                            <Mail className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-[#b8a99a]">Email</p>
                                            <p className="text-[#2c2420] font-medium">placify.team@gmail.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-xl bg-[#e8e0d6] flex items-center justify-center text-[#2c2420]">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-[#b8a99a]">Location</p>
                                            <p className="text-[#2c2420] font-medium">Pune</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-xl bg-[#e8e0d6] flex items-center justify-center text-[#2c2420]">
                                            <Globe className="w-6 h-6" />
                                        </div>
                                     <div>
                                        <p className="text-sm text-[#b8a99a]">GitHub</p>
                                        <p className="text-[#2c2420] font-medium">
                                            github.com/placify
                                        </p>
                                    </div>
                                </div>
                                </div>
                            </div>

                            {/* Right - Contact Form */}
                            <div className="p-8 sm:p-12 bg-white">
                                <form className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-[#2c2420] mb-2">
                                            Your Name
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full px-4 py-3 rounded-xl border border-[#e8e0d6] bg-[#faf8f5] focus:outline-none focus:ring-2 focus:ring-[#d4c9b8] focus:border-transparent transition-all text-[#2c2420]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#2c2420] mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="john@example.com"
                                            className="w-full px-4 py-3 rounded-xl border border-[#e8e0d6] bg-[#faf8f5] focus:outline-none focus:ring-2 focus:ring-[#d4c9b8] focus:border-transparent transition-all text-[#2c2420]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#2c2420] mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            rows="4"
                                            placeholder="How can we help you?"
                                            className="w-full px-4 py-3 rounded-xl border border-[#e8e0d6] bg-[#faf8f5] focus:outline-none focus:ring-2 focus:ring-[#d4c9b8] focus:border-transparent transition-all text-[#2c2420] resize-none"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-[#2c2420] hover:bg-[#4a3c34] text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-[#2c2420]/20 hover:shadow-[#2c2420]/30"
                                    >
                                        Send Message →
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </motion.section>
            </div>

            {/* Profile Slide-out Panel */}
            <div 
                className={`fixed top-0 right-0 h-full w-96 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${
                    isProfileOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <div className="p-8 h-full flex flex-col">
                    {/* Close button */}
                    <button
                        onClick={() => setIsProfileOpen(false)}
                        className="absolute top-4 right-4 text-[#b8a99a] hover:text-[#2c2420] transition-colors p-2"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    {/* Profile Content */}
                    <div className="flex flex-col items-center text-center mt-8">
                        <div className="h-28 w-28 rounded-full bg-[#d4c9b8] flex items-center justify-center text-4xl font-bold text-[#2c2420] shadow-lg">
                            {user?.username?.[0]?.toUpperCase() || "U"}
                        </div>
                        {!isEditing ? (
    <>
        <h3 className="mt-4 text-2xl font-semibold text-[#2c2420]">
            {user?.username || "User"}
        </h3>

        <p className="text-sm text-[#b8a99a]">
            {user?.email || "user@example.com"}
        </p>
    </>
) : (
    <div className="w-full mt-5 space-y-3">

        <input
            type="text"
            value={editUsername}
            onChange={(e) => setEditUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-[#e8e0d6] focus:outline-none focus:ring-2 focus:ring-[#d4c9b8]"
            placeholder="Username"
        />

        <input
            type="email"
            value={editEmail}
            onChange={(e) => setEditEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-[#e8e0d6] focus:outline-none focus:ring-2 focus:ring-[#d4c9b8]"
            placeholder="Email"
        />

        <button
            className="w-full bg-[#2c2420] text-white py-3 rounded-xl disabled:opacity-50"
            onClick={handleUpdateProfile}
            disabled={updateLoading || !editUsername.trim() || !editEmail.trim()}
        >
            {updateLoading ? "Saving..." : "Save Changes"}
        </button>

    </div>
)}
                    </div>

                    <div className="w-full mt-8 pt-8 border-t border-[#e8e0d6]">
                        <div className="space-y-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-[#b8a99a]">Total Interviews</span>
                                <span className="text-[#2c2420] font-semibold">{reports.length}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-[#b8a99a]">Average Score</span>
                                <span className="text-[#2c2420] font-semibold">
                                    {reports.length > 0 
                                        ? Math.round(reports.reduce((acc, r) => acc + r.matchScore, 0) / reports.length)
                                        : 0}%
                                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-[#b8a99a]">Member Since</span>
                                <span className="text-[#2c2420] font-semibold">
                                    {user?.createdAt 
                                        ? new Date(user.createdAt).toLocaleDateString("en-IN", { 
                                            month: "short", 
                                            year: "numeric" 
                                        })
                                        : "2026"}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="w-full mt-8 pt-8 border-t border-[#e8e0d6] space-y-3 mt-auto">
                        <button
                            onClick={() => {
                                navigate("/interview/new")
                                setIsProfileOpen(false)
                            }}
                            className="w-full bg-[#2c2420] hover:bg-[#4a3c34] text-white font-semibold px-4 py-3 rounded-xl transition-all shadow-lg shadow-[#2c2420]/20"
                        >
                            + New Interview
                        </button>
                        <button
                            onClick={handleEditClick}
                            className="w-full bg-[#faf8f5] hover:bg-[#f0ece6] text-[#2c2420] font-semibold px-4 py-3 rounded-xl transition-all border border-[#e8e0d6]"
                        >
                            Edit Profile
                        </button>
                        <button
                            onClick={() => {
                                logout()
                                setIsProfileOpen(false)
                            }}
                            className="w-full bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold px-4 py-3 rounded-xl transition-all border border-rose-200"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>

            {/* Overlay for profile */}
            {isProfileOpen && (
                <div 
                    className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
                    onClick={() => setIsProfileOpen(false)}
                />
            )}

            {/* Footer */}
            <footer className="relative border-t border-[#e8e0d6] bg-white/80 backdrop-blur-md px-4 sm:px-8 py-8">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-[#d4c9b8] flex items-center justify-center text-[#2c2420]">
                            <Target className="w-4 h-4" />
                        </div>
                        <span className="text-sm text-[#5c4e44] font-medium">
                            © 2026 Placify. All rights reserved.
                        </span>
                    </div>
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-sm text-[#b8a99a] hover:text-[#2c2420] transition-colors">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-sm text-[#b8a99a] hover:text-[#2c2420] transition-colors">
                            Terms of Service
                        </a>
                        <a href="#" className="text-sm text-[#b8a99a] hover:text-[#2c2420] transition-colors">
                            Contact
                        </a>
                        <div className="flex items-center gap-3">
                            <a href="#" className="text-[#b8a99a] hover:text-[#2c2420] transition-colors">
                                <span className="sr-only">Twitter</span>
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                                </svg>
                            </a>
                            <a href="#" className="text-[#b8a99a] hover:text-[#2c2420] transition-colors">
                                <span className="sr-only">LinkedIn</span>
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}