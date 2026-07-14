import { ShieldAlert } from 'lucide-react'

export default function Disclaimer({ compact = false }) {
  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200 ${
        compact ? 'px-3 py-2 text-xs' : 'px-4 py-3 text-sm'
      }`}
    >
      <ShieldAlert
        size={compact ? 16 : 18}
        className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-300"
      />
      <p className="leading-snug">
        This chatbot provides <strong>educational information only</strong> and is not a
        substitute for professional medical advice, diagnosis, or treatment.
      </p>
    </div>
  )
}
