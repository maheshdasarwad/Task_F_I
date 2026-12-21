import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { Target, User, Users, Brain, TrendingUp, Bot, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import AnimatedBackground from "../components/AnimatedBackground"

export default function AboutUs() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-[#faf8f5] relative flex flex-col overflow-hidden">
            <AnimatedBackground />

            {/* Navbar */}
            <header className="relative bg-white/80 backdrop-blur-md border-b border-[#e8e0d6] px-4 sm:px-8 py-4 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                    {/* Logo */}
                    <div 
                        className="flex items-center gap-3 cursor-pointer"
                        onClick={() => navigate("/dashboard")}
                    >
                        <div className="h-10 w-10 rounded-xl bg-[#d4c9b8] flex items-center justify-center text-[#2c2420]">
                            <Brain className="w-6 h-6" />
                        </div>
                        <h1 className="text-xl font-semibold text-[#2c2420] tracking-tight">
                            Placify
                        </h1>
                    </div>

                    {/* Center Links */}
                    <nav className="hidden md:flex items-center gap-8">
                        <button onClick={() => navigate("/dashboard")} className="text-sm text-[#5c4e44] hover:text-[#2c2420] transition-colors font-medium">
                            Dashboard
                        </button>
                        <button className="text-sm text-[#2c2420] font-semibold transition-colors">
                            About us
                        </button>
                    </nav>

                    {/* User Actions */}
                    <div className="flex items-center gap-4">
                        {user ? (
                            <button
                                onClick={() => navigate("/dashboard")}
                                className="bg-[#2c2420] hover:bg-[#4a3c34] text-white font-semibold px-4 py-2 rounded-xl transition-all text-sm"
                            >
                                Back to App
                            </button>
                        ) : (
                            <button
                                onClick={() => navigate("/login")}
                                className="bg-[#2c2420] hover:bg-[#4a3c34] text-white font-semibold px-4 py-2 rounded-xl transition-all text-sm"
                            >
                                Login
                            </button>
                        )}
                    </div>
                </div>
            </header>

            <main className="flex-grow relative max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24 w-full z-10">
                {/* Hero Section */}
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-20 min-h-[calc(100vh-200px)] py-10">
                    <div className="text-left space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#e8e0d6] rounded-full text-[#5c4e44] text-sm font-medium shadow-sm">
                            <Sparkles className="w-4 h-4 text-[#8b7a66]" /> AI-Powered Interview
                        </div>
                        
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2c2420] leading-tight">
                            Practice Interviews.<br />
                            <span className="text-[#8b7a66]">Build Confidence.</span><br />
                            Get Hired.
                        </h1>
                        
                        <p className="text-lg text-[#5c4e44] leading-relaxed max-w-xl">
                            Simulate real technical and HR interviews with AI, receive instant feedback, analyze your performance, and improve with every attempt.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => navigate(user ? "/interview/new" : "/register")}
                                className="bg-[#2c2420] hover:bg-[#4a3c34] text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-lg hover:-translate-y-0.5"
                            >
                                Start Mock Interview
                            </button>
                            <button
                                className="bg-white hover:bg-[#faf8f5] text-[#2c2420] border border-[#e8e0d6] font-semibold px-8 py-4 rounded-xl transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                            >
                                Explore How It Works
                            </button>
                        </div>

                        <div className="pt-4 flex flex-wrap items-center gap-3 text-sm text-[#5c4e44] font-medium">
                            <span>10+ Interview Types</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#d4c9b8]" />
                            <span>AI Feedback</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#d4c9b8]" />
                            <span>Voice Interviews</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#d4c9b8]" />
                            <span>Performance Analytics</span>
                        </div>
                    </div>

                    {/* Floating Card */}
                    <div className="relative w-full flex items-center justify-center lg:justify-end">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] max-w-lg aspect-square bg-[#d4c9b8]/40 blur-3xl rounded-full -z-10" />
                        
                        <motion.div
                            animate={{ y: [-10, 10, -10] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-[#e8e0d6] w-full max-w-md relative z-10"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-[#2c2420] flex items-center justify-center shadow-inner">
                                        <Bot className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#2c2420] text-sm">AI INTERVIEWER</h3>
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                            <span className="text-xs text-[#5c4e44] font-medium">Listening...</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-xs font-semibold text-[#8b7a66] bg-[#e8e0d6] px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                                    🎙 00:42
                                </div>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div className="bg-[#faf8f5] rounded-2xl rounded-tl-sm p-5 border border-[#e8e0d6] shadow-sm relative">
                                    <p className="text-[#2c2420] font-medium leading-relaxed">
                                        "Tell me about your most challenging project."
                                    </p>
                                </div>
                            </div>

                            {/* Animated Waveform */}
                            <div className="flex items-center justify-center gap-1.5 h-16">
                                {[...Array(12)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ height: ["20%", "100%", "20%"] }}
                                        transition={{
                                            duration: 1.2,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                            delay: i * 0.1
                                        }}
                                        className="w-1.5 bg-[#8b7a66] rounded-full"
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Our Story & Mission */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-[#2c2420]">Our Story</h2>
                        <p className="text-[#5c4e44] leading-relaxed">
                            PrepAI was born out of a simple observation: the best candidates don't always get the job. 
                            Often, the people who get hired are simply the best at interviewing. We realized that 
                            interviewing is a distinct skill, one that requires practice, feedback, and confidence.
                        </p>
                        <p className="text-[#5c4e44] leading-relaxed">
                            We built this platform using cutting-edge Generative AI to simulate real-world interview 
                            pressures in a safe environment. Whether you're a recent graduate or a seasoned professional, 
                            PrepAI gives you the tools to articulate your true value.
                        </p>
                    </div>
                    <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#e8e0d6] aspect-[4/3]">
                        <img
                            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
                            alt="Team collaboration"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#2c2420]/30 to-transparent" />
                    </div>
                </div>

                {/* Values Section */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-[#2c2420] mb-3">Our Core Values</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                icon: <Users className="w-6 h-6" />,
                                title: "Accessibility",
                                description: "High-quality interview preparation shouldn't be a luxury. We strive to make our tools available to all.",
                                color: "bg-[#e8e0d6]"
                            },
                            {
                                icon: <Brain className="w-6 h-6" />,
                                title: "Innovation",
                                description: "We leverage the latest AI models to create realistic, dynamic, and challenging scenarios.",
                                color: "bg-[#d4c9b8]"
                            },
                            {
                                icon: <TrendingUp className="w-6 h-6" />,
                                title: "Growth",
                                description: "We focus on constructive feedback designed to build confidence and foster continuous improvement.",
                                color: "bg-[#c4b8a8]"
                            }
                        ].map((feature, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 border border-[#e8e0d6] hover:shadow-xl hover:border-[#d4c9b8] transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className={`h-14 w-14 rounded-xl ${feature.color} flex items-center justify-center text-[#2c2420] mb-5`}>
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-[#2c2420] mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-[#5c4e44] leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Call to Action */}
                <div className="bg-[#e8e0d6] rounded-3xl p-12 text-center max-w-4xl mx-auto border border-[#d4c9b8]">
                    <h2 className="text-3xl font-bold text-[#2c2420] mb-4">Ready to start practicing?</h2>
                    <p className="text-[#5c4e44] mb-8 max-w-2xl mx-auto">
                        Join thousands of candidates who have successfully landed their dream roles using PrepAI.
                    </p>
                    <button
                        onClick={() => navigate(user ? "/interview/new" : "/register")}
                        className="bg-[#2c2420] hover:bg-[#4a3c34] text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-lg hover:-translate-y-0.5 inline-flex items-center gap-2"
                    >
                        Get Started Free <span>→</span>
                    </button>
                </div>
            </main>

            {/* Footer */}
            <footer className="relative border-t border-[#e8e0d6] bg-white/80 backdrop-blur-md px-4 sm:px-8 py-8 mt-auto z-40">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-[#d4c9b8] flex items-center justify-center text-[#2c2420]">
                            <Target className="w-4 h-4" />
                        </div>
                        <span className="text-sm text-[#5c4e44] font-medium">
                            © 2026 Placify. All rights reserved.
                        </span>
                    </div>
                </div>
            </footer>
        </div>
    )
}
