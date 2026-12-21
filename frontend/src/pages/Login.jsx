import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Bot } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import AnimatedBackground from "../components/AnimatedBackground"

export default function Login() {
    const { login } = useAuth()
    const navigate = useNavigate()

    const [form, setForm] = useState({ email: "", password: "" })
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
            await login(form.email, form.password)
            navigate("/dashboard")
        } catch (err) {
            setError(err.response?.data?.message || "Login failed.")
        } finally {
            setLoading(false)
        }
    }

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
                        Welcome back
                    </h1>
                    <p className="text-[#5c4e44] text-sm">
                        Login to continue your interview prep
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
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#2c2420] hover:bg-[#4a3c34] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl text-sm transition-all shadow-lg shadow-[#2c2420]/20 hover:shadow-[#2c2420]/30 hover:-translate-y-0.5"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="text-[#8b7a66] text-sm text-center mt-7">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-[#2c2420] font-semibold hover:underline">
                        Register
                    </Link>
                </p>
            </motion.div>
        </div>
    )
}