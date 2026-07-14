"""
AI Medical Chatbot - Flask Backend

Exposes:
  POST /chat    - send a message (with optional session_id) and get an AI reply
  GET  /health  - simple health check endpoint

Chat history is kept ONLY in server memory, keyed by a session_id generated
on the frontend. There is no database and no persistence across restarts.
"""

import os
import uuid
import logging
from datetime import datetime, timedelta

from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from services.gemini_service import GeminiService
from utils.emergency_check import detect_emergency, build_emergency_response

load_dotenv()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("medical-chatbot")

app = Flask(__name__)

# --- CORS ---------------------------------------------------------------
cors_origins = os.environ.get(
    "CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
).split(",")
CORS(app, resources={r"/*": {"origins": [o.strip() for o in cors_origins]}})

# --- In-memory session store ---------------------------------------------
# { session_id: { "history": [ {role, content} ], "last_active": datetime } }
SESSIONS = {}
SESSION_TTL_MINUTES = 60
MAX_HISTORY_MESSAGES = 20  # keep the last N messages sent to the model

# --- Gemini service (lazy init so /health works even without an API key) --
_gemini_service = None
_gemini_init_error = None


def get_gemini_service():
    global _gemini_service, _gemini_init_error
    if _gemini_service is None and _gemini_init_error is None:
        try:
            _gemini_service = GeminiService()
        except Exception as exc:  # noqa: BLE001
            _gemini_init_error = str(exc)
            logger.error("Failed to initialize Gemini service: %s", exc)
    return _gemini_service, _gemini_init_error


def cleanup_sessions():
    """Drop sessions that have been idle longer than SESSION_TTL_MINUTES."""
    cutoff = datetime.utcnow() - timedelta(minutes=SESSION_TTL_MINUTES)
    stale = [sid for sid, s in SESSIONS.items() if s["last_active"] < cutoff]
    for sid in stale:
        del SESSIONS[sid]


def get_or_create_session(session_id):
    if not session_id or session_id not in SESSIONS:
        session_id = session_id or str(uuid.uuid4())
        SESSIONS[session_id] = {"history": [], "last_active": datetime.utcnow()}
    return session_id, SESSIONS[session_id]


@app.route("/health", methods=["GET"])
def health():
    _, init_error = get_gemini_service()
    return jsonify(
        {
            "status": "ok",
            "gemini_configured": init_error is None,
            "active_sessions": len(SESSIONS),
            "timestamp": datetime.utcnow().isoformat() + "Z",
        }
    ), 200


@app.route("/chat", methods=["POST"])
def chat():
    cleanup_sessions()

    payload = request.get_json(silent=True) or {}
    message = (payload.get("message") or "").strip()
    session_id = payload.get("session_id")

    if not message:
        return jsonify({"error": "Message cannot be empty."}), 400

    if len(message) > 4000:
        return jsonify({"error": "Message is too long (max 4000 characters)."}), 400

    session_id, session = get_or_create_session(session_id)
    session["last_active"] = datetime.utcnow()

    # --- Emergency safety net runs before the AI is ever called ---------
    emergency = detect_emergency(message)
    if emergency["is_emergency"]:
        reply_text = build_emergency_response(emergency["matched_categories"])
        session["history"].append({"role": "user", "content": message})
        session["history"].append({"role": "model", "content": reply_text})
        return jsonify(
            {
                "reply": reply_text,
                "session_id": session_id,
                "is_emergency": True,
                "matched_categories": emergency["matched_categories"],
            }
        ), 200

    # --- Normal AI-generated reply ---------------------------------------
    service, init_error = get_gemini_service()
    if init_error:
        return jsonify(
            {
                "error": "The AI service is not configured correctly on the server. "
                "Please check that GEMINI_API_KEY is set.",
                "details": init_error,
            }
        ), 503

    try:
        trimmed_history = session["history"][-MAX_HISTORY_MESSAGES:]
        reply_text = service.generate_reply(trimmed_history, message)
    except Exception as exc:  # noqa: BLE001
        logger.error("Gemini generation failed: %s", exc)
        return jsonify(
            {
                "error": "The AI is temporarily unavailable. Please try again in a moment.",
                "details": str(exc),
            }
        ), 502

    session["history"].append({"role": "user", "content": message})
    session["history"].append({"role": "model", "content": reply_text})

    return jsonify(
        {
            "reply": reply_text,
            "session_id": session_id,
            "is_emergency": False,
            "matched_categories": [],
        }
    ), 200


@app.route("/chat/<session_id>", methods=["DELETE"])
def clear_chat(session_id):
    """Optional endpoint to explicitly clear a session's in-memory history."""
    if session_id in SESSIONS:
        del SESSIONS[session_id]
    return jsonify({"status": "cleared"}), 200


@app.errorhandler(404)
def not_found(_e):
    return jsonify({"error": "Not found."}), 404


@app.errorhandler(500)
def server_error(_e):
    return jsonify({"error": "Internal server error."}), 500


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
