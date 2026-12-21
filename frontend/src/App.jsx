import { Routes, Route, Navigate, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import { useAuth } from "./context/AuthContext"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import NewInterview from "./pages/NewInterview"
import InterviewReport from "./pages/InterviewReport"
import VoiceInterview from "./pages/VoiceInterview"
import SessionReport from "./pages/SessionReport"
import AboutUs from "./pages/AboutUs"
import PageTransition from "./components/PageTransition"

function PrivateRoute({ children }) {
    const { user, loading } = useAuth()
    if (loading) return (
        <div className="min-h-screen bg-[#faf8f5] text-[#2c2420] flex items-center justify-center font-medium">
            Loading...
        </div>
    )
    return user ? children : <Navigate to="/login" replace />
}

export default function App() {
    const location = useLocation()
    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/login"    element={<PageTransition><Login /></PageTransition>} />
                <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
                <Route path="/about"    element={<PageTransition><AboutUs /></PageTransition>} />
                <Route path="/dashboard" element={<PrivateRoute><PageTransition><Dashboard /></PageTransition></PrivateRoute>} />
                <Route path="/interview/new" element={<PrivateRoute><PageTransition><NewInterview /></PageTransition></PrivateRoute>} />
                <Route path="/interview/:id" element={<PrivateRoute><PageTransition><InterviewReport /></PageTransition></PrivateRoute>} />
                <Route path="/interview/:id/session" element={<PrivateRoute><PageTransition><VoiceInterview /></PageTransition></PrivateRoute>} />
                <Route path="/session/:id/report" element={<PrivateRoute><PageTransition><SessionReport /></PageTransition></PrivateRoute>} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </AnimatePresence>
    )
}
