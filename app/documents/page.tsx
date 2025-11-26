import Link from "next/link"

export default function Page() {
  return (
    <section className="section">
      <div className="mx-auto max-w-6xl px-4 grid gap-8">
        <header className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold">Documents</h1>
          <p className="mt-4 text-lg">
            Download core WELO documents and starter templates. Country-specific addenda are
            available via the organiser portal.
          </p>
        </header>

        <div className="card p-6">
          <h2 className="text-xl font-semibold">Public documents</h2>
          <ul className="mt-3 grid gap-2">
            <li><span className="font-medium">WELO Charter &amp; Annexes</span> — coming soon</li>
            <li><Link href="/privacy" className="underline">Privacy Policy</Link></li>
            <li><Link href="/cookies" className="underline">Cookies &amp; Consent</Link></li>
            <li><Link href="/terms" className="underline">Terms of Use</Link></li>
          </ul>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-semibold">Forms</h2>
          <ul className="mt-3 grid gap-2">
            <li><Link href="/interest" className="underline">Register Interest (schools)</Link></li>
            <li><Link href="/register" className="underline">Register Your School</Link></li>
            <li><Link href="/national-reps" className="underline">National Representative Application</Link></li>
          </ul>
        </div>
      </div>
    </section>
  )
}


