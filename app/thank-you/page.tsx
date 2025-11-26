import Link from 'next/link'

export default function ThankYouPage() {
  return (
    <section className="section">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h1 className="text-5xl font-extrabold">Thank You!</h1>
        <p className="mt-4 text-lg">
          Your submission has been received. We’ll be in touch soon.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/" className="btn btn-primary">Back to Home</Link>
          <Link href="/documents" className="btn btn-outline">View Documents</Link>
          <Link href="/contact" className="btn btn-outline">Contact WELO</Link>
        </div>
      </div>
    </section>
  )
}
