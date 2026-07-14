import { useEffect, useRef, useState } from 'react'
import { SendHorizontal } from 'lucide-react'

const MAX_LENGTH = 4000

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`
  }, [value])

  function handleSubmit(e) {
    e?.preventDefault()
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex items-end gap-2 rounded-2xl border border-ink-200 bg-white p-2 shadow-sm transition-shadow focus-within:ring-2 focus-within:ring-clinic-400 dark:border-white/10 dark:bg-ink-800">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value.slice(0, MAX_LENGTH))}
          onKeyDown={handleKeyDown}
          rows={1}
          disabled={disabled}
          placeholder="Ask a health question… (e.g. What helps with a mild headache?)"
          aria-label="Type your health question"
          className="max-h-[200px] flex-1 resize-none bg-transparent px-2 py-2 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none disabled:opacity-60 dark:text-ink-100"
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          aria-label="Send message"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-clinic-700 text-white transition-all hover:bg-clinic-800 disabled:cursor-not-allowed disabled:bg-ink-200 disabled:text-ink-400 dark:disabled:bg-ink-700 dark:disabled:text-ink-500"
        >
          <SendHorizontal size={18} />
        </button>
      </div>
      <div className="mt-1.5 flex items-center justify-between px-1 text-[11px] text-ink-400">
        <span>Press Enter to send, Shift + Enter for a new line</span>
        <span>{value.length}/{MAX_LENGTH}</span>
      </div>
    </form>
  )
}
