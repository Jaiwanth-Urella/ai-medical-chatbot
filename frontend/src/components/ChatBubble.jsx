import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { Check, Copy, TriangleAlert, User } from 'lucide-react'
import PulseLogo from './PulseLogo.jsx'
import { copyToClipboard, formatTime } from '../utils/helpers.js'

export default function ChatBubble({ role, content, timestamp, isEmergency, isError }) {
  const [copied, setCopied] = useState(false)
  const isUser = role === 'user'

  async function handleCopy() {
    const ok = await copyToClipboard(content)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }
  }

  return (
    <div
      className={`group flex items-start gap-3 animate-fade-up ${
        isUser ? 'flex-row-reverse' : ''
      }`}
    >
      {isUser ? (
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-800 text-white dark:bg-ink-200 dark:text-ink-900">
          <User size={16} />
        </div>
      ) : (
        <PulseLogo size={32} className="mt-0.5 shrink-0" />
      )}

      <div className={`flex max-w-[85%] flex-col sm:max-w-[75%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`relative rounded-2xl px-4 py-3 text-[0.95rem] leading-relaxed shadow-sm ${
            isUser
              ? 'rounded-tr-sm bg-clinic-700 text-white'
              : isEmergency
                ? 'rounded-tl-sm bg-red-50 text-red-900 ring-1 ring-red-200 dark:bg-red-500/10 dark:text-red-100 dark:ring-red-500/30'
                : isError
                  ? 'rounded-tl-sm bg-red-50 text-red-800 ring-1 ring-red-200 dark:bg-red-500/10 dark:text-red-100 dark:ring-red-500/30'
                  : 'rounded-tl-sm bg-white text-ink-800 ring-1 ring-ink-100 dark:bg-ink-800 dark:text-ink-100 dark:ring-white/10'
          }`}
        >
          {isEmergency && !isUser && (
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-red-600 dark:text-red-300">
              <TriangleAlert size={14} />
              Possible emergency
            </div>
          )}

          {isUser ? (
            <p className="whitespace-pre-wrap">{content}</p>
          ) : (
            <div className="prose-chat">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          )}

          {!isUser && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy response"
              title="Copy response"
              className="absolute -bottom-3 right-2 flex h-6 w-6 items-center justify-center rounded-md border border-ink-200 bg-white text-ink-500 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 hover:text-clinic-600 dark:border-white/10 dark:bg-ink-900 dark:text-ink-300"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
            </button>
          )}
        </div>

        {timestamp && (
          <span className="mt-1 px-1 text-[11px] text-ink-400">{formatTime(timestamp)}</span>
        )}
      </div>
    </div>
  )
}
