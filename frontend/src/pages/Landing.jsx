import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Brain,
  HeartPulse,
  MessageCircle,
  Moon,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Utensils,
  Zap,
} from 'lucide-react'
import PulseLogo from '../components/PulseLogo.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'
import useTheme from '../hooks/useTheme.js'

const FEATURES = [
  {
    icon: Stethoscope,
    title: 'Symptoms & conditions',
    desc: 'Plain-language explanations of common symptoms and diseases, without the jargon.',
  },
  {
    icon: HeartPulse,
    title: 'First aid basics',
    desc: 'Clear, calm guidance on everyday first aid for minor injuries and ailments.',
  },
  {
    icon: Utensils,
    title: 'Nutrition & exercise',
    desc: 'General wellness guidance on diet, movement, and healthy daily habits.',
  },
  {
    icon: Brain,
    title: 'Mental health',
    desc: 'Supportive, educational information on stress, sleep, and emotional wellbeing.',
  },
  {
    icon: ShieldCheck,
    title: 'Emergency-aware',
    desc: 'Automatically flags emergency symptoms and directs you to seek real care fast.',
  },
  {
    icon: Zap,
    title: 'Instant answers',
    desc: 'Powered by Google Gemini for fast, well-organized, conversational responses.',
  },
]

const STEPS = [
  { label: 'Ask', desc: 'Type any health, wellness, or first-aid question in plain English.' },
  { label: 'Understand', desc: 'Get a clear, well-organized explanation in seconds.' },
  { label: 'Decide', desc: 'Know what to research further or when to see a professional.' },
]

export default function Landing() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-white dark:bg-ink-950">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-ink-100 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-ink-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <PulseLogo size={34} />
            <span className="font-display text-base font-semibold text-ink-900 dark:text-white">
              MedAssist AI
            </span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} onToggle={toggleTheme} className="hidden sm:inline-flex" />
            <Link
              to="/chat"
              className="inline-flex items-center gap-1.5 rounded-xl bg-clinic-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-clinic-800"
            >
              Start Chatting
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-clinic-50 to-transparent dark:from-clinic-950/40" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-2 lg:py-28">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-clinic-200 bg-clinic-50 px-3 py-1 text-xs font-medium text-clinic-700 dark:border-clinic-800 dark:bg-clinic-950 dark:text-clinic-300">
              <Sparkles size={13} />
              Powered by Google Gemini
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink-900 dark:text-white sm:text-5xl">
              Clear answers to your <span className="text-clinic-700 dark:text-clinic-400">everyday health questions.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-600 dark:text-ink-300">
              MedAssist AI explains symptoms, conditions, medicines, nutrition, and first aid in
              plain language — so you can understand what's going on and know your next step.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/chat"
                className="inline-flex items-center gap-2 rounded-xl bg-clinic-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-clinic-700/20 transition-transform hover:-translate-y-0.5 hover:bg-clinic-800"
              >
                <MessageCircle size={17} />
                Chat with MedAssist
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-1.5 rounded-xl border border-ink-200 px-5 py-3 text-sm font-medium text-ink-700 transition-colors hover:bg-ink-50 dark:border-white/10 dark:text-ink-200 dark:hover:bg-white/5"
              >
                See what it can do
              </a>
            </div>
            <p className="mt-6 max-w-lg text-xs leading-relaxed text-ink-400">
              Educational information only — not a substitute for professional medical advice,
              diagnosis, or treatment.
            </p>
          </div>

          {/* Hero visual: vitals card */}
          <div className="relative animate-fade-up [animation-delay:120ms]">
            <div className="mx-auto max-w-sm rounded-2xl border border-ink-100 bg-white p-5 shadow-xl shadow-ink-900/5 dark:border-white/10 dark:bg-ink-900">
              <div className="flex items-center justify-between border-b border-ink-100 pb-3 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <PulseLogo size={28} />
                  <span className="text-sm font-semibold text-ink-800 dark:text-white">MedAssist AI</span>
                </div>
                <span className="flex items-center gap-1 text-[11px] font-medium text-vital-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-vital-500" />
                  Online
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-clinic-700 px-3.5 py-2.5 text-sm text-white">
                  Why do I feel tired after eating lunch?
                </div>
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-ink-50 px-3.5 py-2.5 text-sm text-ink-700 dark:bg-white/5 dark:text-ink-200">
                  This is often called a post-meal energy dip. Common causes include large
                  carb-heavy meals, dehydration, and poor sleep. It's usually harmless...
                </div>
              </div>

              <svg viewBox="0 0 300 60" className="mt-5 h-12 w-full text-clinic-500">
                <path
                  d="M0 30 L50 30 L65 8 L82 52 L100 20 L115 30 L300 30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="500"
                  className="animate-pulse-line"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-ink-900 dark:text-white">
            One assistant, every everyday health question
          </h2>
          <p className="mt-3 text-ink-600 dark:text-ink-300">
            From symptoms to self-care, get organized, easy-to-understand answers whenever you
            need them.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-ink-900"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-clinic-50 text-clinic-700 dark:bg-clinic-950 dark:text-clinic-400">
                <Icon size={19} />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-ink-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-ink-50 dark:bg-ink-900/40">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <h2 className="text-center font-display text-3xl font-bold text-ink-900 dark:text-white">
            How it works
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {STEPS.map((step, i) => (
              <div key={step.label} className="relative text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-clinic-700 font-display text-lg font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-ink-900 dark:text-white">
                  {step.label}
                </h3>
                <p className="mx-auto mt-1.5 max-w-[220px] text-sm text-ink-600 dark:text-ink-300">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="mx-auto max-w-4xl px-5 py-16 sm:py-20">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-500/20 dark:bg-amber-500/10 sm:p-8">
          <div className="flex items-center gap-2.5 text-amber-800 dark:text-amber-200">
            <ShieldCheck size={20} />
            <h3 className="font-display text-lg font-semibold">Built with medical safety in mind</h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-amber-900/90 dark:text-amber-100/90">
            MedAssist AI never attempts to diagnose. If a message mentions emergency symptoms —
            like chest pain, difficulty breathing, stroke symptoms, severe bleeding, loss of
            consciousness, or seizures — it will immediately direct you to seek emergency medical
            care instead of continuing the conversation as usual. Every response is educational
            information only, not medical advice.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-5 pb-20 text-center sm:pb-28">
        <h2 className="font-display text-3xl font-bold text-ink-900 dark:text-white">
          Have a health question right now?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-ink-600 dark:text-ink-300">
          Start a conversation and get a clear, calm answer in seconds.
        </p>
        <Link
          to="/chat"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-clinic-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-clinic-700/20 transition-transform hover:-translate-y-0.5 hover:bg-clinic-800"
        >
          <MessageCircle size={17} />
          Open the Chat
        </Link>
      </section>

      <footer className="border-t border-ink-100 py-8 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-xs text-ink-400 sm:flex-row">
          <div className="flex items-center gap-2">
            <PulseLogo size={22} />
            <span>MedAssist AI — Educational information only.</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Moon size={13} />
            <span>Built with React, Flask &amp; Google Gemini</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
