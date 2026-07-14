"""
Utility for detecting language in a user's message that suggests a possible
medical emergency. This is a simple, transparent keyword-based safety net
that runs BEFORE the message is sent to the AI model, so that emergency
guidance is always shown regardless of what the model would have said.

This is intentionally conservative (it prefers false positives over false
negatives) because the cost of missing a real emergency is far higher than
the cost of an extra safety message.
"""

import re

# Each entry is a tuple of (label, list of regex patterns).
# Patterns are matched case-insensitively against the raw user message.
EMERGENCY_PATTERNS = [
    (
        "chest pain",
        [r"\bchest\s+pain\b", r"\bchest\s+(is\s+)?tight(ness)?\b", r"\bcrushing\s+chest\b"],
    ),
    (
        "difficulty breathing",
        [
            r"\bcan'?t\s+breathe\b",
            r"\bcannot\s+breathe\b",
            r"\bdifficulty\s+breathing\b",
            r"\bshort(ness)?\s+of\s+breath\b",
            r"\bgasping\s+for\s+air\b",
            r"\bchoking\b",
        ],
    ),
    (
        "stroke symptoms",
        [
            r"\bface\s+droop(ing)?\b",
            r"\bslurred\s+speech\b",
            r"\bsudden\s+numbness\b",
            r"\bsudden\s+weakness\b",
            r"\bcan'?t\s+move\s+(my\s+)?(arm|leg|face)\b",
            r"\bstroke\b",
            r"\bsuddenly\s+can'?t\s+speak\b",
        ],
    ),
    (
        "severe bleeding",
        [
            r"\bsevere\s+bleeding\b",
            r"\bbleeding\s+(a\s+lot|heavily|won'?t\s+stop|does\s?n'?t\s+stop)\b",
            r"\bwon'?t\s+stop\s+bleeding\b",
            r"\bhemorrhag(e|ing)\b",
        ],
    ),
    (
        "loss of consciousness",
        [
            r"\bpassed\s+out\b",
            r"\blost\s+consciousness\b",
            r"\bunconscious\b",
            r"\bnot\s+waking\s+up\b",
            r"\bunresponsive\b",
            r"\bfainted\b",
        ],
    ),
    (
        "seizures",
        [
            r"\bseizure(s)?\b",
            r"\bconvulsing\b",
            r"\bconvulsion(s)?\b",
        ],
    ),
    (
        "severe allergic reaction",
        [
            r"\banaphyla(xis|ctic)\b",
            r"\bthroat\s+(is\s+)?closing\b",
            r"\bswelling\s+of\s+(the\s+)?(throat|face|lips)\b",
        ],
    ),
    (
        "suicidal thoughts / self-harm",
        [
            r"\bsuicid(e|al)\b",
            r"\bkill\s+myself\b",
            r"\bwant\s+to\s+die\b",
            r"\bself[\s-]?harm\b",
            r"\bending\s+my\s+life\b",
        ],
    ),
]


def detect_emergency(message: str):
    """
    Scan a user message for emergency keywords/phrases.

    Returns:
        dict with:
            is_emergency (bool)
            matched_categories (list[str])
        or None-equivalent (is_emergency False, empty list) if nothing matches.
    """
    if not message:
        return {"is_emergency": False, "matched_categories": []}

    text = message.lower()
    matched = []

    for label, patterns in EMERGENCY_PATTERNS:
        for pattern in patterns:
            if re.search(pattern, text):
                matched.append(label)
                break

    return {"is_emergency": len(matched) > 0, "matched_categories": matched}


def build_emergency_response(matched_categories):
    """
    Build a clear, non-diagnostic emergency safety message.
    """
    categories_text = ", ".join(matched_categories) if matched_categories else "an urgent symptom"

    if "suicidal thoughts / self-harm" in matched_categories:
        return (
            "I'm really sorry you're going through this. I'm not able to provide crisis "
            "counseling, but please reach out for immediate support:\n\n"
            "- If you are in immediate danger, call your local emergency number right now "
            "(e.g., 911 in the US, 112 in the EU, 999 in the UK).\n"
            "- In the US, you can call or text **988** (Suicide & Crisis Lifeline), available 24/7.\n"
            "- If you're outside the US, please search for your country's crisis helpline or go to "
            "the nearest emergency room.\n\n"
            "You don't have to go through this alone — please talk to a mental health professional, "
            "a trusted person in your life, or a crisis line as soon as you can."
        )

    return (
        f"⚠️ **This sounds like it could be a medical emergency** (possible {categories_text}).\n\n"
        "I'm an educational assistant and I can't diagnose or treat emergencies. Please:\n\n"
        "- **Call your local emergency number immediately** (e.g., 911 in the US, 112 in the EU, "
        "999 in the UK), or\n"
        "- **Go to the nearest emergency room**, or\n"
        "- **Contact a medical professional right away.**\n\n"
        "If you're with someone experiencing these symptoms, stay with them and get emergency help now. "
        "This is not something to wait out or self-treat."
    )
