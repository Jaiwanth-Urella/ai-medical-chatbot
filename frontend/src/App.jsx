import { Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import Chat from './pages/Chat.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/chat" element={<Chat />} />
      <Route
        path="*"
        element={
          <div className="flex min-h-screen flex-col items-center justify-center gap-2 bg-white text-center dark:bg-ink-950">
            <h1 className="font-display text-2xl font-bold text-ink-900 dark:text-white">
              Page not found
            </h1>
            <p className="text-sm text-ink-500 dark:text-ink-400">
              The page you're looking for doesn't exist.
            </p>
            <a href="/" className="mt-3 text-sm font-medium text-clinic-700 hover:underline">
              Go back home
            </a>
          </div>
        }
      />
    </Routes>
  )
}
