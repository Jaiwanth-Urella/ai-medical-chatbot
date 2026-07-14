import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Send a chat message to the backend.
 * @param {string} message
 * @param {string|null} sessionId
 * @returns {Promise<{reply: string, session_id: string, is_emergency: boolean}>}
 */
export async function sendMessage(message, sessionId) {
  try {
    const { data } = await client.post('/chat', {
      message,
      session_id: sessionId,
    })
    return data
  } catch (error) {
    if (error.response) {
      const msg =
        error.response.data?.error ||
        'The AI service ran into a problem. Please try again.'
      throw new Error(msg)
    }
    if (error.code === 'ECONNABORTED') {
      throw new Error('The request timed out. Please check your connection and try again.')
    }
    throw new Error(
      'Could not reach the server. Please make sure the backend is running.',
    )
  }
}

export async function clearServerSession(sessionId) {
  if (!sessionId) return
  try {
    await client.delete(`/chat/${sessionId}`)
  } catch {
    // Non-critical: session will simply expire server-side eventually.
  }
}

export async function checkHealth() {
  try {
    const { data } = await client.get('/health')
    return data
  } catch {
    return null
  }
}

export default client
