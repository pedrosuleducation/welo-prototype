'use client'
import { useState } from 'react'

type Status = { ok: boolean; msg: string } | null

export default function RegisterSchoolPage() {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<Status>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)
    setStatus(null)

    const form = new FormData(e.currentTarget)

    // Required fields for a minimal, actionable registration
    const required = [
      'school_name', 'school_type', 'country', 'city',
      'contact_name', 'contact_email', 'consent'
    ]
    for (const k of required) {
      const v = form.get(k)
      if (!v || (typeof v === 'string' && v.trim() === '')) {
        setBusy(false)
        setStatus({ ok: false, msg: 'Please fill all required fields.' })
        return
      }
    }

    // DEMO ONLY — replace with API call later
    console.log('[REGISTER SCHOOL DEMO]', Object.fromEntries(form.entries()))

    setStatus({ ok:true, msg:'Thanks! Redirecting…' })
setTimeout(() => { window.location.href = '/thank-you' }, 800)

  }

  return (
    <section className="section">
      <div className="mx-auto max-w-3xl px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold">Register Your School</h1>
        <p className="mt-3 text-lg">
          Tell us about your school and the division(s) you wish to enter. We’ll confirm your entry and next steps.
        </p>

        <form onSubmit={onSubmit} className="card p-6 mt-6 grid gap-4" noValidate>
          {/* honeypot + source */}
          <input type="text" name="website_url" className="hidden" tabIndex={-1} autoComplete="off" />
          <input type="hidden" name="source" value="website_register" />

          {/* School details */}
          <fieldset className="grid gap-4">
            <legend className="text-sm font-semibold">School Details</legend>

            <div>
              <label className="block text-sm font-medium" htmlFor="school_name">School Name *</label>
              <input id="school_name" name="school_name" required className="mt-1 w-full rounded border px-3 py-2" />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium" htmlFor="school_type">School Type *</label>
                <select id="school_type" name="school_type" required className="mt-1 w-full rounded border px-3 py-2">
                  <option value="">Select…</option>
                  <option>Public</option>
                  <option>Private</option>
                  <option>International</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium" htmlFor="website">Website (optional)</label>
                <input id="website" name="website" type="url" placeholder="https://…" className="mt-1 w-full rounded border px-3 py-2" />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium" htmlFor="country">Country *</label>
                <input id="country" name="country" required className="mt-1 w-full rounded border px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium" htmlFor="city">City *</label>
                <input id="city" name="city" required className="mt-1 w-full rounded border px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium" htmlFor="timezone">Time Zone (optional)</label>
                <input id="timezone" name="timezone" placeholder="e.g., Europe/Lisbon" className="mt-1 w-full rounded border px-3 py-2" />
              </div>
            </div>
          </fieldset>

          {/* Contact */}
          <fieldset className="grid gap-4">
            <legend className="text-sm font-semibold">Primary Contact</legend>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium" htmlFor="contact_name">Name *</label>
                <input id="contact_name" name="contact_name" required className="mt-1 w-full rounded border px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium" htmlFor="contact_role">Role (optional)</label>
                <input id="contact_role" name="contact_role" placeholder="e.g., English Coordinator" className="mt-1 w-full rounded border px-3 py-2" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium" htmlFor="contact_email">Email *</label>
                <input id="contact_email" name="contact_email" type="email" required className="mt-1 w-full rounded border px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium" htmlFor="contact_phone">Phone (optional)</label>
                <input id="contact_phone" name="contact_phone" placeholder="+351…" className="mt-1 w-full rounded border px-3 py-2" />
              </div>
            </div>
          </fieldset>

          {/* Entry details */}
          <fieldset className="grid gap-4">
            <legend className="text-sm font-semibold">Entry Details</legend>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium" htmlFor="divisions">Division(s)</label>
                <select id="divisions" name="divisions" className="mt-1 w-full rounded border px-3 py-2">
                  <option>Junior</option>
                  <option>Senior</option>
                  <option>Both</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium" htmlFor="teams_per_division">
                  Teams per Division (estimate)
                </label>
                <input id="teams_per_division" name="teams_per_division" type="number" min={1} className="mt-1 w-full rounded border px-3 py-2" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium" htmlFor="preferred_season">Preferred Season (optional)</label>
                <select id="preferred_season" name="preferred_season" className="mt-1 w-full rounded border px-3 py-2">
                  <option value="">No preference</option>
                  <option>Autumn</option>
                  <option>Winter</option>
                  <option>Spring</option>
                  <option>Summer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium" htmlFor="estimated_students">Estimated Students (optional)</label>
                <input id="estimated_students" name="estimated_students" type="number" min={1} className="mt-1 w-full rounded border px-3 py-2" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium" htmlFor="notes">Notes (optional)</label>
              <textarea id="notes" name="notes" rows={4} className="mt-1 w-full rounded border px-3 py-2" />
            </div>
          </fieldset>

          {/* Consent */}
          <div className="flex items-start gap-2">
            <input id="consent" name="consent" type="checkbox" required />
            <label htmlFor="consent" className="text-sm">
              I consent to WELO processing this data according to the{' '}
              <a href="/privacy" className="text-blue-600 underline">Privacy Policy</a>.
            </label>
          </div>

          <button disabled={busy} className="btn btn-primary w-fit">
            {busy ? 'Submitting…' : 'Submit Registration'}
          </button>

          {status && (
            <div role="status" className={`rounded border p-3 ${status.ok ? 'border-green-400 bg-green-50 dark:bg-green-900/20' : 'border-red-400 bg-red-50 dark:bg-red-900/20'}`}>
              {status.msg}
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

