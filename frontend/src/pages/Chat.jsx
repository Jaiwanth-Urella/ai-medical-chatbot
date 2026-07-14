import { useEffect, useRef, useState } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import Header from '../components/Header.jsx'
import ChatBubble from '../components/ChatBubble.jsx'
import ChatInput from '../components/ChatInput.jsx'
import TypingIndicator from '../components/TypingIndicator.jsx'
import Disclaimer from '../components/Disclaimer.jsx'
import useChat from '../hooks/useChat.js'
import useTheme from '../hooks/useTheme.js'
import { Activity, Apple, Brain, HeartPulse } from 'lucide-react'

const SUGGESTIONS = [
  { icon: HeartPulse, text: 'What are common causes of a mild headache?' },
  { icon: Apple, text: 'What foods help lower cholesterol naturally?' },
  { icon: Brain, text: 'What are simple ways to manage everyday stress?' },
  { icon: Activity, text: 'How much exercise is recommended per week?' },
]

export default function Chat() {
  const {
    conversations,
    activeConversation,
    activeId,
    isLoading,
    newChat,
    selectConversation,
    deleteConversation,
    clearActiveChat,
    sendMessage,
  } = useChat()
  const { theme, toggleTheme } = useTheme()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    const el = scrollRef.current
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    }
  }, [activeConversation?.messages, isLoading])

  const messages = activeConversation?.messages ?? []
  const showSuggestions = messages.length <= 1

  return (
    <div className="flex h-screen overflow-hidden bg-ink-50 dark:bg-ink-950">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        conversations={conversations}
        activeId={activeId}
        onNewChat={() => {
          newChat()
          setSidebarOpen(false)
        }}
        onSelectConversation={(id) => {
          selectConversation(id)
          setSidebarOpen(false)
        }}
        onDeleteConversation={deleteConversation}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          onClearChat={clearActiveChat}
          theme={theme}
          onToggleTheme={toggleTheme}
          title={activeConversation?.title}
        />

        <div className="border-b border-ink-100 bg-white px-4 py-2 dark:border-white/10 dark:bg-ink-900 sm:px-6">
          <Disclaimer compact />
        </div>

        <main
          ref={scrollRef}
          className="scrollbar-thin flex-1 overflow-y-auto px-4 py-6 sm:px-6"
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
            {messages.map((msg) => (
              <ChatBubble
                key={msg.id}
                role={msg.role}
                content={msg.content}
                timestamp={msg.timestamp}
                isEmergency={msg.isEmergency}
                isError={msg.isError}
              />
            ))}

            {isLoading && <TypingIndicator />}

            {showSuggestions && !isLoading && (
              <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SUGGESTIONS.map(({ icon: Icon, text }) => (
                  <button
                    key={text}
                    type="button"
                    onClick={() => sendMessage(text)}
                    className="flex items-start gap-3 rounded-xl border border-ink-200 bg-white p-3.5 text-left text-sm text-ink-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-clinic-300 hover:shadow-md dark:border-white/10 dark:bg-ink-800 dark:text-ink-200"
                  >
                    <Icon size={17} className="mt-0.5 shrink-0 text-clinic-600 dark:text-clinic-400" />
                    {text}
                  </button>
                ))}
              </div>
            )}
          </div>
        </main>

        <footer className="border-t border-ink-100 bg-white px-4 py-4 dark:border-white/10 dark:bg-ink-900 sm:px-6">
          <div className="mx-auto w-full max-w-3xl">
            <ChatInput onSend={sendMessage} disabled={isLoading} />
          </div>
        </footer>
      </div>
    </div>
  )
}
