import Link from 'next/link'

type Article = {
  slug: string
  title: string
  summary: string
  date: string
  tag?: string
}

const ARTICLES: Article[] = [
  {
    slug: 'welo-2026-announced',
    title: 'WELO 2026 Season Announced',
    summary: 'Dates for national qualifiers and the UK finals have been published, along with updated country quotas.',
    date: '2025-10-24',
    tag: 'Announcement',
  },
  {
    slug: 'learnright-verification-update',
    title: 'LearnRight Verification Update',
    summary: 'Clarifications on verification workflows and ranking eligibility ahead of the new season.',
    date: '2025-10-18',
    tag: 'Governance',
  },
  {
    slug: 'partner-highlight-ets',
    title: 'Partner Highlight: ETS',
    summary: 'A closer look at how ETS supports standards-aligned tasks and verification.',
    date: '2025-10-10',
    tag: 'Partners',
  },
]

export default function NewsPage() {
  return (
    <section className="section">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold">News</h1>
        <p className="mt-4 text-lg max-w-3xl">
          Updates for schools, national organisers, and partners.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ARTICLES.map(a => (
            <article key={a.slug} className="card p-6 flex flex-col">
              <div className="text-xs uppercase tracking-wide text-slate-500">{a.tag}</div>
              <h2 className="mt-1 text-lg font-semibold">{a.title}</h2>
              <p className="mt-2">{a.summary}</p>
              <div className="mt-3 text-xs text-slate-500">{new Date(a.date).toLocaleDateString()}</div>
              <div className="mt-auto pt-4">
                <Link href={`/news/${a.slug}`} className="text-blue-600 underline underline-offset-4">
                  Read more
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Optional: RSS + press link */}
        <div className="mt-8 text-sm">
          For media enquiries, visit <Link href="/press" className="underline">Press &amp; Partners</Link>.
        </div>
      </div>
    </section>
  )
}

