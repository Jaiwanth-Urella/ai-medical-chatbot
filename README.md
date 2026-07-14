# MedAssist AI — Educational Medical Chatbot

A modern, ChatGPT-style AI chatbot that answers general health and wellness questions,
built as a full-stack portfolio project. It explains symptoms, conditions, medicines
(general info only), nutrition, exercise, mental health, and first aid in plain language
— with built-in safety guardrails for emergency situations.

> ⚠️ **This project provides educational information only and is not a substitute for
> professional medical advice, diagnosis, or treatment.**

---

## Overview

- **Frontend:** React + Vite + Tailwind CSS, a polished ChatGPT-like interface with a
  professional medical theme (blue/white palette, light & dark mode, smooth animations).
- **Backend:** Python Flask REST API that talks to the Google Gemini API.
- **No database:** Chat history is kept only in memory (browser state + Flask in-memory
  session dict) for the duration of the session. Nothing is persisted to disk.
- **Safety first:** Every message is scanned for emergency-symptom language *before* it
  reaches the AI. If detected, the user is immediately told to seek emergency care.

---

## Features

### AI Chat
- Ask open-ended health questions and get clear, well-organized answers.
- Covers diseases, symptoms, medicines (general info only), nutrition, exercise, mental
  health, and first aid.
- Conversation context is maintained for the current session (per conversation).

### Chat Interface
- ChatGPT-style layout with a collapsible, mobile-friendly sidebar.
- "New Chat" button + session-only chat history list.
- Distinct user / AI chat bubbles with avatars and timestamps.
- Typing indicator animation while the AI is responding.
- Auto-scroll to the latest message.
- Copy-response button on every AI message.
- Clear-chat button to reset the current conversation.
- **Enter** to send, **Shift + Enter** for a new line.
- Markdown rendering for AI responses (lists, bold text, etc).

### Medical Safety
- A persistent disclaimer banner is shown at the top of every chat.
- Keyword + pattern-based emergency detection (chest pain, difficulty breathing, stroke
  symptoms, severe bleeding, loss of consciousness, seizures, severe allergic reactions,
  and suicidal ideation) runs **before** any AI call. Matches short-circuit straight to a
  clear "seek emergency care" message — the AI is never asked to improvise in an
  emergency.
- The AI's system prompt explicitly forbids diagnosing and instructs it to recommend
  professional care when appropriate.

### UI / UX
- Modern medical design system: clinical blue + vital teal accents on a clean white /
  slate base, rounded cards, soft shadows.
- Signature "pulse line" (EKG-style) animated logo used throughout the app.
- Full light/dark mode toggle (persisted in `localStorage`).
- Fully responsive, mobile-first layout with an off-canvas sidebar on small screens.
- Accessible focus states and `prefers-reduced-motion` support.
- Professional landing page (hero, features, how-it-works, safety section, CTA) plus the
  chat application itself.

### Backend
- `POST /chat` — send `{ message, session_id }`, get back
  `{ reply, session_id, is_emergency, matched_categories }`.
- `GET /health` — service + Gemini configuration health check.
- `DELETE /chat/<session_id>` — explicitly clear a session's in-memory history.
- Sessions auto-expire after 60 minutes of inactivity (in-memory only, no persistence).
- Friendly, descriptive JSON error responses on any failure (missing API key, Gemini
  errors, timeouts, empty messages, etc.).

---

## Tech Stack

| Layer      | Technology                                   |
|------------|-----------------------------------------------|
| Frontend   | React 18, Vite, Tailwind CSS, React Router     |
| HTTP       | Axios                                         |
| Icons      | Lucide React                                  |
| Markdown   | react-markdown                                |
| Backend    | Python, Flask, Flask-CORS                     |
| AI         | Google Gemini API (`google-generativeai`)     |
| Deployment | Docker + Docker Compose (optional), Nginx      |

---

## Project Structure

```
medical-chatbot/
├── frontend/
│   ├── src/
│   │   ├── components/     # Sidebar, ChatBubble, ChatInput, Header, etc.
│   │   ├── pages/          # Landing.jsx, Chat.jsx
│   │   ├── hooks/          # useChat.js, useTheme.js
│   │   ├── services/       # api.js (Axios client)
│   │   ├── utils/          # helpers.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   ├── Dockerfile
│   └── nginx.conf
├── backend/
│   ├── services/
│   │   └── gemini_service.py
│   ├── utils/
│   │   └── emergency_check.py
│   ├── app.py
│   ├── requirements.txt
│   ├── .env.example
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## Environment Variables

### Backend (`backend/.env`)

| Variable         | Description                                      | Default                                      |
|------------------|---------------------------------------------------|-----------------------------------------------|
| `GEMINI_API_KEY` | Your Google Gemini API key (**required**)          | —                                             |
| `GEMINI_MODEL`   | Gemini model name                                  | `gemini-1.5-flash`                            |
| `PORT`           | Port the Flask server listens on                   | `5000`                                        |
| `CORS_ORIGINS`   | Comma-separated list of allowed frontend origins   | `http://localhost:5173,http://127.0.0.1:5173` |

Get a free Gemini API key at: https://aistudio.google.com/app/apikey

### Frontend (`frontend/.env`)

| Variable              | Description                  | Default                 |
|------------------------|-------------------------------|--------------------------|
| `VITE_API_BASE_URL`   | Base URL of the Flask backend | `http://localhost:5000` |

---

## How to Run the Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

pip install -r requirements.txt

cp .env.example .env
# then edit .env and add your GEMINI_API_KEY

python app.py
# Backend runs on http://localhost:5000
```

Verify it's running:

```bash
curl http://localhost:5000/health
```

---

## How to Run the Frontend

```bash
cd frontend
npm install

cp .env.example .env
# edit .env if your backend runs somewhere other than localhost:5000

npm run dev
# Frontend runs on http://localhost:5173
```

Open `http://localhost:5173` in your browser. Click **Start Chatting** to open the chat
interface.

---

## Running with Docker (optional)

From the project root:

```bash
export GEMINI_API_KEY=your_gemini_api_key_here
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

---

## API Reference

### `POST /chat`

**Request body**
```json
{
  "message": "What are common causes of a headache?",
  "session_id": "optional-existing-session-id"
}
```

**Response**
```json
{
  "reply": "There are several common causes of headaches...",
  "session_id": "generated-or-existing-session-id",
  "is_emergency": false,
  "matched_categories": []
}
```

### `GET /health`

```json
{
  "status": "ok",
  "gemini_configured": true,
  "active_sessions": 2,
  "timestamp": "2026-07-14T12:00:00Z"
}
```

---

## Future Improvements

- Persist chat history with a real database (PostgreSQL / MongoDB) and user accounts.
- Streaming AI responses (token-by-token) instead of a single response payload.
- Voice input and text-to-speech output.
- Multi-language support.
- Symptom checker with structured follow-up questions.
- Rate limiting and authentication for production deployments.
- Automated tests (Jest/React Testing Library on the frontend, Pytest on the backend).
- Analytics dashboard for anonymized, aggregate usage insights.

---

## Disclaimer

MedAssist AI is a portfolio/demo project. It is **not** a medical device, and it does
**not** provide medical advice, diagnosis, or treatment. Always consult a qualified
healthcare professional for any medical concerns, and contact emergency services
immediately in a medical emergency.
