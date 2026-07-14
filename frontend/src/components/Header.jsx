import { Menu, Trash2 } from 'lucide-react'
import ThemeToggle from './ThemeToggle.jsx'

export default function Header({ onMenuClick, onClearChat, theme, onToggleTheme, title }) {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-ink-200 bg-white/80 px-4 py-3 backdrop-blur-sm dark:border-white/10 dark:bg-ink-900/80">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-white/10 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>
        <h1 className="truncate font-display text-sm font-semibold text-ink-800 dark:text-white sm:text-base">
          {title || 'New Chat'}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onClearChat}
          className="hidden items-center gap-1.5 rounded-lg border border-ink-200 px-3 py-1.5 text-xs font-medium text-ink-600 transition-colors hover:bg-ink-50 dark:border-white/10 dark:text-ink-300 dark:hover:bg-white/5 sm:flex"
        >
          <Trash2 size={14} />
          Clear chat
        </button>
        <button
          type="button"
          onClick={onClearChat}
          aria-label="Clear chat"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-500 hover:bg-ink-50 dark:border-white/10 dark:text-ink-300 dark:hover:bg-white/5 sm:hidden"
        >
          <Trash2 size={16} />
        </button>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  )
}
