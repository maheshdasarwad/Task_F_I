import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Bot } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import AnimatedBackground from "../components/AnimatedBackground"

export default function Register() {
    const { register } = useAuth()
    const navigate = useNavigate()

    const [form, setForm] = useState({ username: "", email: "", password: "" })
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setError("")
        setLoading(true)
        try {
            await register(form.username, form.email, form.password)
            navigate("/dashboard")
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed.")
        } finally {
            setLoading(false)
        }
    }

    function getStrength(pwd) {
        if (!pwd) return 0
        let s = 0
        if (pwd.length > 5) s += 1
        if (pwd.length > 8) s += 1
        if (/[A-Z]/.test(pwd)) s += 1
        if (/[0-9]/.test(pwd)) s += 1
        if (/[^A-Za-z0-9]/.test(pwd)) s += 1
        return Math.min(s, 4)
    }
    const strength = getStrength(form.password)
    const strengthColors = ["bg-[#e8e0d6]", "bg-rose-400", "bg-amber-400", "bg-emerald-400", "bg-emerald-600"]
    const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"]

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-10 relative overflow-hidden">
            <AnimatedBackground />

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="relative w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl p-8 sm:p-10 shadow-xl border border-[#e8e0d6]"
            >

                <div className="mb-8 text-center">
                    <div className="mx-auto mb-5 h-14 w-14 rounded-2xl bg-[#d4c9b8] flex items-center justify-center shadow-inner text-[#2c2420]">
                        <Bot className="w-8 h-8" />
                    </div>

                    <h1 className="text-3xl font-bold text-[#2c2420] mb-2 tracking-tight">
                        Create account
                    </h1>
                    <p className="text-[#5c4e44] text-sm">
                        Start preparing for your dream job
                    </p>
                </div>

                {error && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-600 text-sm rounded-xl px-4 py-3 mb-5">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="text-sm text-[#5c4e44] mb-2 block font-medium">
                            Username
                        </label>
                        <input
                            type="text"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            required
                            placeholder="johndoe"
                            className="w-full bg-[#faf8f5] text-[#2c2420] rounded-xl px-4 py-3 text-sm border border-[#e8e0d6] placeholder:text-[#b8a99a] focus:outline-none focus:ring-2 focus:ring-[#d4c9b8] transition-all"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-[#5c4e44] mb-2 block font-medium">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="you@example.com"
                            className="w-full bg-[#faf8f5] text-[#2c2420] rounded-xl px-4 py-3 text-sm border border-[#e8e0d6] placeholder:text-[#b8a99a] focus:outline-none focus:ring-2 focus:ring-[#d4c9b8] transition-all"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-[#5c4e44] mb-2 block font-medium">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            required
                            placeholder="••••••••"
                            className="w-full bg-[#faf8f5] text-[#2c2420] rounded-xl px-4 py-3 text-sm border border-[#e8e0d6] placeholder:text-[#b8a99a] focus:outline-none focus:ring-2 focus:ring-[#d4c9b8] transition-all"
                        />
                        {form.password && (
                            <div className="mt-2">
                                <div className="flex gap-1 h-1.5 mb-1">
                                    {[1, 2, 3, 4].map(level => (
                                        <div 
                                            key={level} 
                                            className={`flex-1 rounded-full transition-colors ${strength >= level ? strengthColors[strength] : "bg-[#e8e0d6]"}`} 
                                        />
                                    ))}
                                </div>
                                <p className={`text-xs text-right font-medium ${strength > 2 ? "text-emerald-600" : "text-[#8b7a66]"}`}>
                                    {strengthLabels[strength]}
                                </p>
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#2c2420] hover:bg-[#4a3c34] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl text-sm transition-all shadow-lg shadow-[#2c2420]/20 hover:shadow-[#2c2420]/30 hover:-translate-y-0.5"
                    >
                        {loading ? "Creating account..." : "Register"}
                    </button>
                </form>

                <p className="text-[#8b7a66] text-sm text-center mt-7">
                    Already have an account?{" "}
                    <Link to="/login" className="text-[#2c2420] font-semibold hover:underline">
                        Login
                    </Link>
                </p>
            </motion.div>
        </div>
    )
}