import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="section">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h1 className="text-7xl font-extrabold text-blue-600 dark:text-blue-400">404</h1>
        <h2 className="mt-2 text-2xl font-semibold">Page Not Found</h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          The page you’re looking for doesn’t exist or was moved.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/" className="btn btn-primary">Home</Link>
          <Link href="/contact" className="btn btn-outline">Contact WELO</Link>
        </div>
      </div>
    </section>
  )
}
