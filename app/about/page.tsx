import Link from 'next/link'

export default function AboutPage() {
  return (
    <section className="section">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold">About WELO</h1>
        <p className="mt-4 text-lg max-w-3xl">
          The World English Language Olympics (WELO) is a standards-aligned competition pathway
          that runs national qualifiers in partner countries and culminates in UK finals verified by
          LearnRight.
        </p>

        {/* How it works */}
        <div className="card p-6 mt-8">
          <h2 className="text-xl font-semibold">How it works</h2>
          <ol className="mt-4 space-y-3 list-decimal pl-6">
            <li>
              Schools <Link href="/register" className="underline">register their school</Link>.
            </li>
            <li>
              National qualifiers run locally under WELO rules and LearnRight verification.
            </li>
            <li>
              Top teams/individuals progress to the UK finals.
            </li>
            <li>
              Awards and official communications are published; the{' '}
              <Link href="/members" className="underline">Member Schools</Link> directory
              lists verified participants.
            </li>
          </ol>
        </div>

        {/* CTAs */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link href="/register" className="btn btn-primary">Register Your School</Link>
          <Link href="/members" className="btn btn-outline">Member Schools</Link>
          <Link href="/contact" className="btn btn-outline">Contact & Resources</Link>
        </div>

        {/* Governance */}
        <div className="mt-10 prose prose-slate dark:prose-invert">
          <h2>Governance & Verification</h2>
          <p>
            WELO follows published governance and a transparent verification model in partnership with
            LearnRight. National representatives coordinate qualifiers; the WELO Governing Committee
            oversees rules, divisions, and fairness.
          </p>
        </div>
      </div>
    </section>
  )
}


