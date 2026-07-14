import { useCallback, useMemo, useState } from 'react'
import { sendMessage as sendMessageToApi, clearServerSession } from '../services/api.js'
import { generateId } from '../utils/helpers.js'

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi, I'm **MedAssist AI**. Ask me about symptoms, conditions, medicines, nutrition, exercise, mental health, or first aid, and I'll do my best to explain things clearly.\n\nWhat would you like to know today?",
  timestamp: new Date(),
  isEmergency: false,
}

function createConversation() {
  return {
    id: generateId(),
    sessionId: null,
    title: 'New Chat',
    messages: [WELCOME_MESSAGE],
  }
}

/**
 * Manages all chat state for the current browser session only (no
 * database, nothing persisted beyond a page refresh). Supports multiple
 * conversations, each with its own backend session_id for context.
 */
export default function useChat() {
  const [conversations, setConversations] = useState(() => [createConversation()])
  const [activeId, setActiveId] = useState(() => conversations[0].id)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeId) ?? conversations[0],
    [conversations, activeId],
  )

  const updateConversation = useCallback((id, updater) => {
    setConversations((prev) =>
      prev.map((conv) => (conv.id === id ? updater(conv) : conv)),
    )
  }, [])

  const newChat = useCallback(() => {
    const conv = createConversation()
    setConversations((prev) => [conv, ...prev])
    setActiveId(conv.id)
    setError(null)
  }, [])

  const selectConversation = useCallback((id) => {
    setActiveId(id)
    setError(null)
  }, [])

  const deleteConversation = useCallback(
    (id) => {
      setConversations((prev) => {
        const remaining = prev.filter((c) => c.id !== id)
        if (remaining.length === 0) {
          const fresh = createConversation()
          setActiveId(fresh.id)
          return [fresh]
        }
        if (id === activeId) {
          setActiveId(remaining[0].id)
        }
        return remaining
      })
    },
    [activeId],
  )

  const clearActiveChat = useCallback(() => {
    if (!activeConversation) return
    clearServerSession(activeConversation.sessionId)
    updateConversation(activeConversation.id, (conv) => ({
      ...conv,
      sessionId: null,
      title: 'New Chat',
      messages: [WELCOME_MESSAGE],
    }))
    setError(null)
  }, [activeConversation, updateConversation])

  const sendMessage = useCallback(
    async (text) => {
      if (!activeConversation || !text.trim()) return
      const convId = activeConversation.id
      setError(null)

      const userMessage = {
        id: generateId(),
        role: 'user',
        content: text,
        timestamp: new Date(),
      }

      updateConversation(convId, (conv) => ({
        ...conv,
        title: conv.title === 'New Chat' ? text.slice(0, 40) : conv.title,
        messages: [...conv.messages, userMessage],
      }))

      setIsLoading(true)
      try {
        const data = await sendMessageToApi(text, activeConversation.sessionId)

        const aiMessage = {
          id: generateId(),
          role: 'assistant',
          content: data.reply,
          timestamp: new Date(),
          isEmergency: Boolean(data.is_emergency),
        }

        updateConversation(convId, (conv) => ({
          ...conv,
          sessionId: data.session_id ?? conv.sessionId,
          messages: [...conv.messages, aiMessage],
        }))
      } catch (err) {
        const errorMessage = {
          id: generateId(),
          role: 'assistant',
          content:
            err.message || 'Something went wrong while contacting the AI. Please try again.',
          timestamp: new Date(),
          isError: true,
        }
        updateConversation(convId, (conv) => ({
          ...conv,
          messages: [...conv.messages, errorMessage],
        }))
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    },
    [activeConversation, updateConversation],
  )

  return {
    conversations,
    activeConversation,
    activeId,
    isLoading,
    error,
    newChat,
    selectConversation,
    deleteConversation,
    clearActiveChat,
    sendMessage,
  }
}
