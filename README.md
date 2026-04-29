# MindfulU — Student Mental Health Support Platform

A full-stack web application that provides mental health support to university students.

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 19 + Vite | UI components & build tool |
| Backend | Node.js + Express 5 | REST API server |
| Database | NeDB (file-based) | Persistent data storage |
| Auth | JWT + bcrypt | Secure authentication |

## Quick Start

### 1. Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 2. Setup Environment

```bash
# Copy the example env file
cp server/.env.example server/.env
```

### 3. Seed the Database

```bash
cd server
node src/seed.js
cd ..
```

This creates default users:
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@mindfulu.edu | admin123 |
| Student | student@university.edu | student123 |

### 4. Start Both Servers

Open **two terminals**:

```bash
# Terminal 1 — Backend API (port 5000)
cd server
node src/index.js

# Terminal 2 — Frontend Dev Server (port 5173)
npm run dev
```

### 5. Open in Browser

Navigate to **http://localhost:5173**

> **Important**: Both the backend (port 5000) and frontend (port 5173) must be running simultaneously.

## Features

1. **Self-Help Resources** — Articles, worksheets, exercises with detailed step-by-step guides
2. **Therapy Sessions** — Book sessions with qualified counselors, filter by situation
3. **Video/Voice Calls** — Connect with therapists via video or voice calls
4. **Chat Consultation** — Real-time chat with therapist responses
5. **Prescriptions** — Receive wellness action plans from counselors
6. **Support Groups** — Join peer communities and participate in forums
7. **Motivational Messages** — Daily wellness messages on the dashboard
8. **Admin Dashboard** — Platform analytics, resource/session management

## API Endpoints

- `POST /api/auth/signup` — Register
- `POST /api/auth/login` — Login
- `GET /api/resources` — List resources
- `GET /api/resources/:id` — Resource detail with full article
- `GET /api/sessions` — List therapy sessions
- `PUT /api/sessions/:id/book` — Book a session
- `POST /api/consultations/:sessionId/start` — Start consultation
- `POST /api/consultations/:sessionId/message` — Chat with therapist
- `GET /api/messages/daily` — Daily motivational message
- `GET /api/groups` — List support groups

## Project Structure

```
├── src/                    # Frontend (React)
│   ├── pages/              # Page components
│   ├── components/         # Reusable UI components
│   ├── context/            # Auth state management
│   └── api.js              # API client
├── server/                 # Backend (Express)
│   ├── src/routes/         # API route handlers
│   ├── src/middleware/      # Auth middleware
│   ├── src/db.js           # Database config
│   └── src/seed.js         # Database seeder
└── vite.config.js          # Vite + API proxy config
```
