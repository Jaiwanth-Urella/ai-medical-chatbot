/**
 * Generate a lightweight unique id (used for chat message keys and session ids).
 */
export function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

/**
 * Format a Date (or timestamp) as a short local time string, e.g. "10:42 AM".
 */
export function formatTime(date) {
  const d = date instanceof Date ? date : new Date(date)
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

/**
 * Keyword patterns used purely for an instant client-side UI hint (e.g. a
 * small red badge while the message is being typed). The authoritative
 * safety check always happens on the backend.
 */
const CLIENT_EMERGENCY_PATTERNS = [
  /chest pain/i,
  /can'?t breathe/i,
  /difficulty breathing/i,
  /stroke/i,
  /severe bleeding/i,
  /unconscious/i,
  /seizure/i,
  /suicid/i,
]

export function looksLikeEmergency(text) {
  if (!text) return false
  return CLIENT_EMERGENCY_PATTERNS.some((pattern) => pattern.test(text))
}

/**
 * Basic clipboard copy helper with a fallback for older browsers.
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      return true
    } catch {
      return false
    }
  }
}
