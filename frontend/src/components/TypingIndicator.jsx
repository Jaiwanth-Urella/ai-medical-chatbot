import PulseLogo from './PulseLogo.jsx'

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 animate-fade-up">
      <PulseLogo size={32} className="mt-0.5 shrink-0" />
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-white px-4 py-3.5 shadow-sm ring-1 ring-ink-100 dark:bg-ink-800 dark:ring-white/10">
        <span className="h-2 w-2 rounded-full bg-clinic-400 animate-bounce-dot [animation-delay:-0.3s]" />
        <span className="h-2 w-2 rounded-full bg-clinic-400 animate-bounce-dot [animation-delay:-0.15s]" />
        <span className="h-2 w-2 rounded-full bg-clinic-400 animate-bounce-dot" />
      </div>
    </div>
  )
}
