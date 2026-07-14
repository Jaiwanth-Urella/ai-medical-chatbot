"""
Thin wrapper around the Google Gemini API for the medical chatbot.

Keeps all Gemini-specific setup (model config, system prompt, safety
settings) in one place so the Flask route stays clean.
"""

import os
import google.generativeai as genai

SYSTEM_PROMPT = """You are MedAssist AI, an educational medical information assistant.

Your role:
- Answer general questions about diseases, symptoms, medicines (general information
  only, never prescribing or dosing instructions tailored to one person), nutrition,
  exercise, mental health, and basic first aid.
- Explain things in clear, simple, empathetic language a non-medical person can understand.
- When relevant, mention common causes, general self-care measures, and when someone
  should see a doctor.

Strict rules you must always follow:
1. You are NOT a doctor and you must never present yourself as one. Do not give a
   definitive diagnosis. Use phrases like "this could be related to..." or
   "possible causes include..." instead of declaring what someone has.
2. Do not prescribe specific medication dosages for an individual. You may mention
   general, widely known information (e.g., "ibuprofen is a common over-the-counter
   pain reliever") but always recommend confirming dosage with a pharmacist or doctor.
3. If a message describes emergency symptoms (chest pain, difficulty breathing, stroke
   signs, severe bleeding, loss of consciousness, seizures, severe allergic reaction,
   suicidal thoughts), tell the user clearly to seek immediate emergency care or contact
   emergency services. Do not attempt to diagnose or reassure them that it's not serious.
4. Always be calm, warm, and reassuring in tone, while being medically responsible.
5. Keep answers well-organized: use short paragraphs, and bullet points for lists of
   symptoms, causes, or steps.
6. Remind the user, when appropriate (especially for anything symptom-related), that
   this is educational information only and not a substitute for professional medical
   advice, diagnosis, or treatment.
7. If asked something entirely outside health/medical/wellness topics, gently redirect
   the conversation back to how you can help with health-related questions.
"""


class GeminiService:
    def __init__(self):
        api_key = os.environ.get("GEMINI_API_KEY")
        if not api_key:
            raise RuntimeError(
                "GEMINI_API_KEY is not set. Please add it to your .env file."
            )

        genai.configure(api_key=api_key)

        model_name = os.environ.get("GEMINI_MODEL", "gemini-1.5-flash")

        self.model = genai.GenerativeModel(
            model_name=model_name,
            system_instruction=SYSTEM_PROMPT,
            generation_config={
                "temperature": 0.6,
                "top_p": 0.9,
                "top_k": 40,
                "max_output_tokens": 1024,
            },
        )

    def generate_reply(self, history, user_message):
        """
        history: list of {"role": "user"|"model", "content": str}
        user_message: the newest user message (str)

        Returns the assistant's reply text.
        """
        gemini_history = [
            {"role": item["role"], "parts": [item["content"]]} for item in history
        ]

        chat = self.model.start_chat(history=gemini_history)
        response = chat.send_message(user_message)

        text = (response.text or "").strip()
        if not text:
            raise RuntimeError("Empty response received from the AI model.")

        return text
