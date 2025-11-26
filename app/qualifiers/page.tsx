import Link from "next/link"

export default function Page() {
  return (
    <section className="section">
      <div className="mx-auto max-w-6xl px-4 grid gap-8">
        <header className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold">National Qualifiers</h1>
          <p className="mt-4 text-lg">
            National organisers run qualifiers under the WELO Charter and LearnRight verification.
            Formats may vary, but eligibility, divisions, and tie-breakers are consistent.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="card p-6">
            <h3 className="text-lg font-semibold">Divisions</h3>
            <p className="mt-2">Age/level divisions and tasks are defined centrally for fairness.</p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold">Verification</h3>
            <p className="mt-2">Only LearnRight-verified results qualify for rankings and finals.</p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold">Quotas</h3>
            <p className="mt-2">
              Country quotas are published on{" "}
              <Link href="/countries-quotas" className="underline">Countries &amp; Quotas</Link>.
            </p>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-semibold">Get involved</h2>
          <p className="mt-2">
            New to WELO? Start by telling us about your school. Ready to join this season?
            Register directly.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/interest" className="btn btn-primary">Register Interest</Link>
            <Link href="/register" className="btn btn-outline">Register Your School</Link>
            <Link href="/national-reps" className="btn btn-outline">Become a National Rep</Link>
          </div>
        </div>
      </div>
    </section>
  )
}


