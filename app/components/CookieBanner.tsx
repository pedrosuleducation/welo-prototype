'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const KEY = 'welo_cookie_consent' // 'accepted' | 'declined'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // show only if no prior choice
    const choice = typeof window !== 'undefined' ? localStorage.getItem(KEY) : 'accepted'
    if (!choice) setVisible(true)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-xl bg-slate-900 text-white p-4 shadow-xl flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed">
            We use functional cookies and GA4 with Consent Mode. Read our{' '}
            <Link href="/cookies" className="underline text-blue-300">Cookies &amp; Consent</Link>.
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => { localStorage.setItem(KEY, 'declined'); setVisible(false) }}
              className="px-3 py-2 rounded-lg border border-white/30 text-sm"
            >
              Decline
            </button>
            <button
              onClick={() => { localStorage.setItem(KEY, 'accepted'); setVisible(false) }}
              className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-sm font-semibold"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
