# Placify | AI-Powered Mock Interview Platform

**Prepare smarter. Practice confidently. Improve with personalized AI feedback.**

Placify is a full-stack interview preparation platform that converts a candidate's resume, self-description and target job description into a personalized preparation plan. It combines AI-generated interview questions, voice-based mock interviews and performance evaluation in one web application.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Render](https://img.shields.io/badge/Hosted_on-Render-46E3B7?logo=render&logoColor=black)](https://render.com/)

## Live Demo

**[Launch Placify](https://placify-dzxq.onrender.com)** · [GitHub repository](https://github.com/Nirjala-pagare/Placify)

> The application is hosted on Render. A free instance may take some time to start after inactivity. AI features depend on provider availability and usage quotas.

## Problem Statement

Traditional interview preparation often relies on generic question banks and lacks personalized feedback. Students and job seekers need a way to identify role-specific skill gaps, practice realistic interviews and understand how to improve their answers.

Placify addresses this problem by combining resume-based preparation, spoken interview practice and AI-assisted feedback in a single workflow.

## Key Features

| Feature | Description |
| --- | --- |
| Personalized preparation | Upload a PDF resume and provide a job description and self-description. |
| Profile matching | Receive an AI-estimated job match score from 0 to 100. |
| Technical questions | Practice role-specific questions with interviewer intent and answer guidance. |
| Behavioral questions | Prepare for HR and behavioral interviews with structured answer guidance, including STAR. |
| Skill gap analysis | Identify missing skills categorized by severity. |
| Preparation roadmap | Follow a personalized day-wise study plan. |
| Voice mock interview | Listen to spoken questions and record verbal answers. |
| AI answer evaluation | Receive per-answer scores, feedback and an overall interview assessment. |
| Interview history | Access saved preparation reports and voice interview sessions. |
| PDF functionality | Generate a tailored resume PDF and use the existing report printing/download workflow. |
| Authentication | Register, log in, manage a profile and access protected resources using JWT-based authentication. |

AI-generated scores are preparation aids, not validated hiring decisions or guaranteed hiring outcomes.

## How It Works

1. Register or log in.
2. Upload a resume in PDF format and enter the target job description and self-description.
3. Generate a personalized interview preparation report.
4. Review technical questions, behavioral questions, skill gaps and the study plan.
5. Start a voice-based mock interview and record answers.
6. Submit the interview for AI evaluation and view the performance report.
7. Revisit saved reports through the dashboard.

## System Architecture

```mermaid
flowchart TD
    U[Candidate / Browser] --> F[React + Vite Frontend]
    F -->|Same-origin REST API| B[Node.js + Express Backend]
    B --> A[JWT Authentication]
    B --> P[Resume PDF Extraction]
    B --> AI[AI Generation and Evaluation Service]
    B --> V[ElevenLabs Voice Services]
    B --> PDF[Puppeteer PDF Generation]
    B --> DB[(MongoDB Atlas)]
    P --> AI
    AI --> L[Configured LLM Provider]
    V -->|Speech synthesis and transcription| B
    subgraph Render[Render Web Service]
      F
      B
    end
```

The backend serves the compiled React application in production. During development, Vite proxies `/api` requests to Express. MongoDB Atlas stores application data in the `interview-master` database.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite 8, Tailwind CSS 4, React Router, Axios, Framer Motion, Lucide |
| Backend | Node.js, Express 5, REST APIs |
| Database | MongoDB Atlas, Mongoose |
| AI | Google Gemini API; Groq configuration for report evaluation where enabled |
| Voice | ElevenLabs speech-to-text and text-to-speech |
| File handling | Multer, pdf-parse |
| PDF generation | Puppeteer |
| Authentication | JWT, bcrypt, cookies |
| Testing tools | Jest, Supertest, mongodb-memory-server |
| Deployment | GitHub, Render |

## Project Structure

```text
Placify/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   ├── server.js
│   ├── package.json
│   └── .env                 # local only, never commit
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   └── services/
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22.12+ (Node 22 series recommended) and npm
- Git
- MongoDB Atlas connection string or local MongoDB instance
- Gemini and ElevenLabs API credentials; Groq credentials if the report integration uses Groq
- A browser with microphone access for voice interviews

### 1. Clone the repository

```bash
git clone https://github.com/Nirjala-pagare/Placify.git
cd Placify
```

### 2. Install dependencies

```bash
npm ci --prefix backend
npm ci --include=dev --prefix frontend
```

### 3. Configure environment variables

Create `backend/.env` with your own credentials:

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/interview-master
JWT_SECRET=replace_with_a_long_random_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
ELEVENLABS_API_KEY=your_elevenlabs_api_key
GROQ_API_KEY=your_groq_api_key
```

| Variable | Purpose |
| --- | --- |
| `MONGO_URI` | MongoDB connection string; use an Atlas URI for cloud hosting |
| `JWT_SECRET` | Secret used for token signing |
| `GOOGLE_GENAI_API_KEY` | Gemini AI requests |
| `ELEVENLABS_API_KEY` | Speech synthesis and transcription |
| `GROQ_API_KEY` | Groq requests, if enabled in the report service |
| `GOOGLE_APPLICATION_CREDENTIALS` | Optional service account file path, only if required by the configured Google Cloud integration |
| `PORT` | Backend port; defaults to 3000 locally |
| `NODE_ENV` | Set to `production` for production hosting |

Never commit real credentials or service account files. Use a database user with access limited to the application's database where possible.

### 4. Start the backend and frontend

Terminal 1:

```bash
cd backend
npm run dev
```

Terminal 2 (from the project root):

```bash
cd frontend
npm run dev
```

Open **http://localhost:5173**. The backend runs at **http://localhost:3000** by default.

## API Reference

Protected endpoints require an authenticated session.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Log in |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/get-me` | Get current user |
| PUT | `/api/auth/profile` | Update profile |
| POST | `/api/interview/` | Upload resume and generate preparation report |
| GET | `/api/interview/` | List preparation reports |
| GET | `/api/interview/report/:interviewId` | Retrieve a report |
| POST | `/api/interview/resume/pdf/:interviewReportId` | Generate tailored resume PDF |
| POST | `/api/voice-interview/session` | Create voice interview session |
| GET | `/api/voice-interview/sessions` | List voice sessions |
| GET | `/api/voice-interview/session/:sessionId` | Retrieve session |
| GET | `/api/voice-interview/session/:sessionId/question/:questionIndex/audio` | Retrieve spoken question |
| POST | `/api/voice-interview/session/:sessionId/answer` | Submit audio answer |
| POST | `/api/voice-interview/session/:sessionId/complete` | Complete interview and generate assessment |

## Production Deployment

Placify is deployed as a single Render Node web service with MongoDB Atlas.

| Setting | Value |
| --- | --- |
| Branch | `main` |
| Root directory | Repository root (leave blank) |
| Node version | `22.24.0` |
| `NODE_ENV` | `production` |

**Build command**

```bash
npm ci --prefix backend && npm ci --include=dev --prefix frontend && npm run build --prefix frontend
```

**Start command**

```bash
cd backend && node server.js
```

Set the required environment variables in Render, allow its outbound network access in Atlas, and use the platform-provided `PORT`. Express serves `frontend/dist` with an SPA fallback for frontend routes. Keep API routing separate from the SPA fallback.

## Reliability and Security

- Protected API routes and password hashing.
- Environment-based configuration and separate database storage.
- Report-generation retry handling and response validation, as implemented in the reported reliability update.
- Safe retry of failed interview completion without discarding submitted answers.
- Production same-origin API routing.

AI providers may return quota, overload or timeout errors. A successful deployment does not guarantee every external API request succeeds. Review dependency audit findings before wider public use; do not blindly apply breaking dependency upgrades.

## Future Enhancements

- Interview performance trends and progress analytics.
- Topic-wise practice and adaptive question difficulty.
- Additional language support for voice interviews.
- Automated integration tests and CI checks.
- Improved dependency security, bundle optimization and accessibility.


Built to help students and job seekers prepare for interviews with greater clarity and confidence.
