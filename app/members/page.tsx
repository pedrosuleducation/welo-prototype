'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'

type Division = 'Junior' | 'Senior'

type School = {
  region: string
  country: string
  division: Division
  name: string
  city?: string
}

type RankingRow = {
  school: string
  country: string
  division: Division
  score: number        // aggregate score
  tieBreaker?: number  // smaller is better (e.g., penalties, time, etc.)
}

// ---------- SAMPLE DATA (replace with real data later) ----------
const DIRECTORY: School[] = [
  { region: 'Europe', country: 'Portugal', division: 'Junior', name: 'Escola Atlântica', city: 'Lisbon' },
  { region: 'Europe', country: 'Portugal', division: 'Senior', name: 'Colégio Lx', city: 'Porto' },
  { region: 'Europe', country: 'United Kingdom', division: 'Junior', name: 'St. Albans High', city: 'St Albans' },
  { region: 'Europe', country: 'United Kingdom', division: 'Senior', name: 'Wessex College', city: 'Exeter' },
  { region: 'Middle East', country: 'United Arab Emirates', division: 'Junior', name: 'Al Noor Academy', city: 'Dubai' },
  { region: 'Middle East', country: 'United Arab Emirates', division: 'Senior', name: 'Desert Star', city: 'Abu Dhabi' },
]

const RANKINGS: RankingRow[] = [
  { school: 'Wessex College', country: 'United Kingdom', division: 'Senior', score: 96.8, tieBreaker: 2 },
  { school: 'Colégio Lx', country: 'Portugal', division: 'Senior', score: 95.1, tieBreaker: 4 },
  { school: 'St. Albans High', country: 'United Kingdom', division: 'Junior', score: 93.2, tieBreaker: 3 },
  { school: 'Escola Atlântica', country: 'Portugal', division: 'Junior', score: 92.6, tieBreaker: 5 },
  { school: 'Al Noor Academy', country: 'United Arab Emirates', division: 'Junior', score: 89.4, tieBreaker: 7 },
  { school: 'Desert Star', country: 'United Arab Emirates', division: 'Senior', score: 88.9, tieBreaker: 8 },
  // …add more rows; we’ll still only show top N
]
// ---------------------------------------------------------------

export default function MemberSchoolsPage() {
  // Directory filters
  const [region, setRegion] = useState('')
  const [country, setCountry] = useState('')
  const [division, setDivision] = useState<'' | Division>('')
  const [q, setQ] = useState('')

  // Floating back button visibility
  const [showFab, setShowFab] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowFab(window.scrollY > 120)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Directory computed lists
  const regions = useMemo(
    () => Array.from(new Set(DIRECTORY.map(d => d.region))),
    []
  )

  const countries = useMemo(
    () =>
      Array.from(
        new Set(DIRECTORY.filter(d => !region || d.region === region).map(d => d.country))
      ).sort(),
    [region]
  )

  const dirRows = useMemo(() => {
    let r = DIRECTORY.slice()
    if (region) r = r.filter(s => s.region === region)
    if (country) r = r.filter(s => s.country === country)
    if (division) r = r.filter(s => s.division === division)
    if (q.trim()) {
      const s = q.toLowerCase()
      r = r.filter(x => [x.name, x.city ?? '', x.country].some(v => String(v).toLowerCase().includes(s)))
    }
    r.sort((a, b) => a.country.localeCompare(b.country) || a.name.localeCompare(b.name))
    return r
  }, [region, country, division, q])

  // ---------- Rankings controls ----------
  const [rankDivision, setRankDivision] = useState<'' | Division>('') // optional filter
  const [rankCountry, setRankCountry] = useState('')                  // optional filter
  const [topN, setTopN] = useState<10 | 25 | 50>(25)

  const rankingCountries = useMemo(
    () => Array.from(new Set(RANKINGS.map(r => r.country))).sort(),
    []
  )

  const topRankingRows = useMemo(() => {
    let rows = RANKINGS.slice()
    if (rankDivision) rows = rows.filter(r => r.division === rankDivision)
    if (rankCountry) rows = rows.filter(r => r.country === rankCountry)

    // Sort by score desc; tieBreaker asc; then school name asc
    rows.sort((a, b) =>
      b.score - a.score ||
      (a.tieBreaker ?? 9999) - (b.tieBreaker ?? 9999) ||
      a.school.localeCompare(b.school)
    )

    return rows.slice(0, topN)
  }, [rankDivision, rankCountry, topN])

  return (
    <section className="section relative">
      <div className="mx-auto max-w-6xl px-4">
        {/* Header with static back button */}
        <div className="mb-4">
          <h1 className="text-4xl md:text-5xl font-extrabold">Member Schools</h1>
          <p className="mt-2 text-lg max-w-3xl">
            Browse participating schools by region, country and division.
          </p>

          <div className="mt-4">
            <Link
              href="/"
              className="inline-block rounded-lg border px-3 py-2 text-sm
                         border-slate-300 text-slate-700 hover:bg-slate-100
                         dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800 transition"
            >
              ← Back to Home
            </Link>
          </div>
        </div>

        {/* --------- Member Schools Directory --------- */}
        <div className="card p-4 mt-6">
          <div className="grid gap-3 md:grid-cols-5">
            <div>
              <label className="block text-sm font-medium">Region</label>
              <select
                value={region}
                onChange={e => { setRegion(e.target.value); setCountry('') }}
                className="mt-1 w-full rounded border px-3 py-2"
              >
                <option value="">All</option>
                {regions.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium">Country</label>
              <select
                value={country}
                onChange={e => setCountry(e.target.value)}
                className="mt-1 w-full rounded border px-3 py-2"
              >
                <option value="">All</option>
                {countries.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium">Division</label>
              <select
                value={division}
                onChange={e => setDivision(e.target.value as Division | '')}
                className="mt-1 w-full rounded border px-3 py-2"
              >
                <option value="">Both</option>
                <option value="Junior">Junior</option>
                <option value="Senior">Senior</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium">Search</label>
              <input
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="School, city, country…"
                className="mt-1 w-full rounded border px-3 py-2"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th className="p-3 font-semibold">Region</th>
                <th className="p-3 font-semibold">Country</th>
                <th className="p-3 font-semibold">Division</th>
                <th className="p-3 font-semibold">School</th>
                <th className="p-3 font-semibold">City</th>
              </tr>
            </thead>
            <tbody>
              {dirRows.map((s, i) => (
                <tr key={`${s.country}-${s.name}-${i}`} className="border-t">
                  <td className="p-3">{s.region}</td>
                  <td className="p-3">{s.country}</td>
                  <td className="p-3">{s.division}</td>
                  <td className="p-3">{s.name}</td>
                  <td className="p-3">{s.city ?? '—'}</td>
                </tr>
              ))}
              {dirRows.length === 0 && (
                <tr><td colSpan={5} className="p-6 text-center text-slate-500">No schools match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Directory view. Official rankings are shown separately below and limited to the top cohort.
        </p>

        {/* --------- Rankings (Top N) --------- */}
        <div className="card p-6 mt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Rankings (Top {topN})</h2>
              <p className="text-sm text-slate-500">
                Published rankings highlight the leading schools. Full tables are available to member schools and officials.
              </p>
            </div>

            <div className="flex gap-3">
              <div>
                <label className="block text-xs font-medium">Division</label>
                <select
                  value={rankDivision}
                  onChange={e => setRankDivision(e.target.value as Division | '')}
                  className="mt-1 rounded border px-3 py-2 text-sm"
                >
                  <option value="">All</option>
                  <option value="Junior">Junior</option>
                  <option value="Senior">Senior</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium">Country</label>
                <select
                  value={rankCountry}
                  onChange={e => setRankCountry(e.target.value)}
                  className="mt-1 rounded border px-3 py-2 text-sm"
                >
                  <option value="">All</option>
                  {rankingCountries.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium">Show Top</label>
                <select
                  value={topN}
                  onChange={e => setTopN(Number(e.target.value) as 10 | 25 | 50)}
                  className="mt-1 rounded border px-3 py-2 text-sm"
                >
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border">
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="p-3 font-semibold">#</th>
                  <th className="p-3 font-semibold">School</th>
                  <th className="p-3 font-semibold">Country</th>
                  <th className="p-3 font-semibold">Division</th>
                  <th className="p-3 font-semibold text-right">Score</th>
                </tr>
              </thead>
              <tbody>
                {topRankingRows.map((r, i) => (
                  <tr key={`${r.country}-${r.school}-${i}`} className="border-t">
                    <td className="p-3">{i + 1}</td>
                    <td className="p-3">{r.school}</td>
                    <td className="p-3">{r.country}</td>
                    <td className="p-3">{r.division}</td>
                    <td className="p-3 text-right">{r.score.toFixed(1)}</td>
                  </tr>
                ))}
                {topRankingRows.length === 0 && (
                  <tr><td colSpan={5} className="p-6 text-center text-slate-500">No ranking data yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            Note: Only the top cohort is displayed publicly (Top 10/25/50). Tie-breakers are applied where relevant.
          </p>
        </div>
      </div>

      {/* Floating back button */}
      <Link
        href="/"
        className={[
          'fixed bottom-4 left-4 z-40 rounded-full border px-4 py-2 text-sm shadow transition',
          'border-slate-300 bg-white/90 backdrop-blur hover:bg-white',
          'dark:border-slate-600 dark:bg-slate-900/80 dark:hover:bg-slate-900',
          'transform-gpu duration-300 ease-out',
          showFab ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none',
        ].join(' ')}
        aria-label="Back to Home"
      >
        ← Home
      </Link>
    </section>
  )
}

