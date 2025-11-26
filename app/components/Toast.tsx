'use client'

import { useEffect, useState } from 'react'

/**
 * Shows a small success toast if sessionStorage contains 'welo_toast'.
 * Any page can trigger it by: sessionStorage.setItem('welo_toast', 'Your message')
 * The toast auto-hides after 2.5s and clears the key.
 */
export default function Toast() {
  const [msg, setMsg] = useState<string | null>(null)

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? sessionStorage.getItem('welo_toast') : null
    if (stored) {
      setMsg(stored)
      sessionStorage.removeItem('welo_toast')
      const t = setTimeout(() => setMsg(null), 2500)
      return () => clearTimeout(t)
    }
  }, [])

  if (!msg) return null

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 left-0 right-0 z-[70] flex justify-center px-4"
    >
      <div className="max-w-md w-full rounded-xl border shadow-lg px-4 py-3
                      bg-white text-slate-900 border-slate-200
                      dark:bg-slate-900 dark:text-slate-100 dark:border-slate-700">
        <div className="flex items-start gap-3">
          <span className="mt-0.5">✅</span>
          <p className="text-sm">{msg}</p>
        </div>
      </div>
    </div>
  )
}
