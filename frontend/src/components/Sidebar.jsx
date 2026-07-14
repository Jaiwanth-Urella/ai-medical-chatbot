import { MessageSquarePlus, MessageSquareText, Trash2, X, Stethoscope, Home } from 'lucide-react'
import { Link } from 'react-router-dom'
import PulseLogo from './PulseLogo.jsx'

export default function Sidebar({
  isOpen,
  onClose,
  conversations,
  activeId,
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
}) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-ink-200 bg-white transition-transform duration-200 dark:border-white/10 dark:bg-ink-900 lg:static lg:z-0 lg:translate-x-0 ${
          isOpen ? 'translate-x-0 animate-slide-in' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-ink-100 px-4 py-4 dark:border-white/10">
          <Link to="/" className="flex items-center gap-2.5">
            <PulseLogo size={32} />
            <div className="leading-tight">
              <p className="font-display text-sm font-semibold text-ink-900 dark:text-white">
                MedAssist AI
              </p>
              <p className="text-[11px] text-ink-400">Educational only</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-ink-400 hover:bg-ink-100 dark:hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-3 pt-3">
          <button
            type="button"
            onClick={onNewChat}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-clinic-700 px-3 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-clinic-800"
          >
            <MessageSquarePlus size={17} />
            New Chat
          </button>
        </div>

        <nav className="scrollbar-thin mt-2 flex-1 space-y-1 overflow-y-auto px-3 py-2">
          <p className="px-2 pb-1 pt-2 text-[11px] font-medium uppercase tracking-wide text-ink-400">
            Chat History
          </p>
          {conversations.length === 0 && (
            <p className="px-2 py-2 text-xs text-ink-400">
              Your chats appear here for this session only.
            </p>
          )}
          {conversations.map((conv) => (
            <div
              key={conv.id}
              className={`group flex items-center gap-1 rounded-lg pr-1 transition-colors ${
                conv.id === activeId
                  ? 'bg-clinic-50 dark:bg-white/10'
                  : 'hover:bg-ink-50 dark:hover:bg-white/5'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectConversation(conv.id)}
                className={`flex flex-1 items-center gap-2 truncate px-2 py-2.5 text-left text-sm ${
                  conv.id === activeId
                    ? 'font-medium text-clinic-800 dark:text-white'
                    : 'text-ink-600 dark:text-ink-300'
                }`}
              >
                <MessageSquareText size={15} className="shrink-0 opacity-70" />
                <span className="truncate">{conv.title}</span>
              </button>
              <button
                type="button"
                onClick={() => onDeleteConversation(conv.id)}
                aria-label="Delete conversation"
                className="rounded-md p-1.5 text-ink-300 opacity-0 transition-opacity hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 dark:hover:bg-red-500/10"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </nav>

        <div className="border-t border-ink-100 px-4 py-3 dark:border-white/10">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs text-ink-500 transition-colors hover:bg-ink-50 hover:text-ink-700 dark:text-ink-400 dark:hover:bg-white/5"
          >
            <Home size={14} />
            Back to home
          </Link>
          <p className="mt-2 flex items-center gap-1.5 px-2 text-[11px] text-ink-400">
            <Stethoscope size={12} />
            Not a substitute for professional care
          </p>
        </div>
      </aside>
    </>
  )
}
