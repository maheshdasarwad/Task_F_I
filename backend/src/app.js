const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const path = require("node:path")

const app = express()

// Allow Vite dev server and any Replit preview domain
const ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:3000",
    /\.replit\.dev$/,
    /\.repl\.co$/,
    /\.replit\.app$/,
]

app.use(cors({
    origin: (origin, callback) => {
        if (!origin) return callback(null, true)
        const allowed = ALLOWED_ORIGINS.some(o =>
            typeof o === "string" ? o === origin : o.test(origin)
        )
        callback(null, allowed)
    },
    credentials: true,
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

const authRouter         = require("./routes/auth.routes")
const interviewRouter    = require("./routes/interview.routes")
const voiceInterviewRouter = require("./routes/voiceInterview.routes")

app.use("/api/auth",           authRouter)
app.use("/api/interview",      interviewRouter)
app.use("/api/voice-interview", voiceInterviewRouter)

if (app.get("env") === "production") {
    const frontendDist = path.resolve(__dirname, "../../frontend/dist")

    app.use("/api", (_req, res) => res.status(404).json({ message: "API route not found." }))
    app.use(express.static(frontendDist))

    app.get("/{*path}", (req, res, next) => {
        if (!req.accepts("html") || req.path.startsWith("/assets/") || path.extname(req.path)) {
            return next()
        }
        res.sendFile(path.join(frontendDist, "index.html"))
    })
}

module.exports = app
