'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

type Committee = { name: string; role: string; org?: string }
type Rep = { region?: string; country: string; name: string; surname: string; email: string }

const COMMITTEE: Committee[] = [
  { name: 'Name One', role: 'Chair, Governing Committee', org: 'WELO' },
  { name: 'Name Two', role: 'Verification Lead', org: 'LearnRight' },
  { name: 'Name Three', role: 'Academic Standards' },
]

const REPS: Rep[] = [
  { region: 'Europe', country: 'Portugal', name: 'Ana', surname: 'Silva', email: 'ana.silva@example.org' },
  { region: 'Europe', country: 'United Kingdom', name: 'Mark', surname: 'Evans', email: 'mark.evans@example.org' },
  { region: 'Middle East', country: 'United Arab Emirates', name: 'Noor', surname: 'Hassan', email: 'noor.hassan@example.org' },
]

export default function ContactPage() {
  const [region, setRegion] = useState('')
  const [country, setCountry] = useState('')
  const [q, setQ] = useState('')

  const regions = useMemo(() => Array.from(new Set(REPS.map(r => r.region ?? ''))).filter(Boolean), [])
  const countries = useMemo(() => Array.from(new Set(REPS.filter(r => !region || r.region === region).map(r => r.country))).sort(), [region])

  const filtered = useMemo(() => {
    let rows = REPS.slice()
    if (region) rows = rows.filter(r => r.region === region)
    if (country) rows = rows.filter(r => r.country === country)
    if (q.trim()) {
      const s = q.toLowerCase()
      rows = rows.filter(r => [r.name, r.surname, r.country].some(v => String(v).toLowerCase().includes(s)))
    }
    rows.sort((a,b) => a.country.localeCompare(b.country) || a.surname.localeCompare(b.surname))
    return rows
  }, [region, country, q])

  return (
    <section className="section">
      <div className="mx-auto max-w-6xl px-4 grid gap-8">
        {/* Secretariat */}
        <div className="card p-6">
          <h1 className="text-3xl font-bold">WELO Secretariat</h1>
          <p className="mt-2 text-sm">Learn Right. Compete Fairly. Celebrate Excellence.</p>
          <ul className="mt-3 text-sm grid sm:grid-cols-3 gap-2">
            <li><span className="font-medium">General:</span> <a className="underline" href="mailto:[insert]">[insert]</a></li>
            <li><span className="font-medium">Media:</span> <a className="underline" href="mailto:[insert]">[insert]</a></li>
            <li><span className="font-medium">Address:</span> [insert]</li>
          </ul>
        </div>

        {/* Governing Committee */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold">Governing Committee</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {COMMITTEE.map((m, i) => (
              <div key={i} className="rounded-xl border p-4">
                <div className="font-medium">{m.name}</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">{m.role}</div>
                {m.org && <div className="text-xs text-slate-500">{m.org}</div>}
              </div>
            ))}
          </div>
        </div>

        {/* National Representatives - searchable */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold">National Representatives</h2>
          <p className="mt-2 text-sm">Find your country’s representative.</p>

          <div className="mt-4 grid gap-3 md:grid-cols-5">
            <div>
              <label className="block text-sm font-medium">Region</label>
              <select value={region} onChange={e => { setRegion(e.target.value); setCountry('') }} className="mt-1 w-full rounded border px-3 py-2">
                <option value="">All</option>
                {regions.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium">Country</label>
              <select value={country} onChange={e => setCountry(e.target.value)} className="mt-1 w-full rounded border px-3 py-2">
                <option value="">All</option>
                {countries.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="md:col-span-3">
              <label className="block text-sm font-medium">Search</label>
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Name, surname, country…" className="mt-1 w-full rounded border px-3 py-2" />
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border">
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="p-3 font-semibold">Region</th>
                  <th className="p-3 font-semibold">Country</th>
                  <th className="p-3 font-semibold">Name</th>
                  <th className="p-3 font-semibold">Surname</th>
                  <th className="p-3 font-semibold">Email</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr key={`${r.country}-${r.surname}-${i}`} className="border-t">
                    <td className="p-3">{r.region ?? '—'}</td>
                    <td className="p-3">{r.country}</td>
                    <td className="p-3">{r.name}</td>
                    <td className="p-3">{r.surname}</td>
                    <td className="p-3"><a className="underline" href={`mailto:${r.email}`}>{r.email}</a></td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan={5} className="p-6 text-center text-slate-500">No representatives found.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        {/* Resources in the Contact hub */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold">Resources</h2>
          <div className="mt-3 grid gap-6 md:grid-cols-3">
            <div>
              <div className="font-medium">Documents</div>
              <ul className="mt-2 grid gap-2 text-sm">
                <li><Link href="/privacy" className="underline">Privacy Policy</Link></li>
                <li><Link href="/cookies" className="underline">Cookies & Consent</Link></li>
                <li><Link href="/terms" className="underline">Terms of Use</Link></li>
                <li><span className="text-slate-500">WELO Charter & Annexes — coming soon</span></li>
              </ul>
            </div>
            <div>
              <div className="font-medium">News</div>
              <ul className="mt-2 grid gap-2 text-sm">
                <li><Link href="/news/welo-2026-announced" className="underline">WELO 2026 Season Announced</Link></li>
                <li><Link href="/news/learnright-verification-update" className="underline">LearnRight Verification Update</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-medium">Press</div>
              <ul className="mt-2 grid gap-2 text-sm">
                <li><a className="underline" href="/media/welo-logo-svg.zip">WELO Logo Pack (SVG)</a></li>
                <li><a className="underline" href="/media/welo-logo-png.zip">WELO Logo Pack (PNG)</a></li>
                <li><a className="underline" href="/media/press-kit.zip">Press Kit (ZIP)</a></li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}


