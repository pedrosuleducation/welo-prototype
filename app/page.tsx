import Link from 'next/link'

export default function HomePage() {
  return (
    <>
      {/* ===== HERO with background image ===== */}
      <section
        className="relative h-[68vh] min-h-[520px] flex items-center"
        style={{
          backgroundImage: "url(/images/hero/welo-hero.jpg)",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* overlay for readability */}
        <div className="absolute inset-0 bg-black/40 dark:bg-black/50" />
        <div className="relative z-10 mx-auto max-w-6xl px-4">
          <div className="max-w-2xl text-white">
            <p className="uppercase tracking-widest text-xs/relaxed font-semibold opacity-90">
              Global • Fair • Verified
            </p>
            <h1 className="mt-3 text-5xl md:text-6xl font-extrabold leading-tight">
              The global stage for English excellence.
            </h1>
            <p className="mt-4 text-lg opacity-95">
              WELO unites schools worldwide through fair, standards-aligned competitions —
              from national qualifiers to UK finals verified by LearnRight.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/register" className="btn btn-primary text-base">
                Register Your School
              </Link>
              <Link href="/members" className="btn btn-outline text-base">
                Member Schools
              </Link>
              <Link href="/contact" className="btn btn-outline text-base">
                Contact & Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== METRICS band ===== */}
      <section className="bg-slate-50 dark:bg-slate-900/40 border-y">
        <div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 sm:grid-cols-3 text-center">
          <div>
            <div className="text-3xl font-bold">30+</div>
            <div className="text-sm text-slate-600 dark:text-slate-300">Countries</div>
          </div>
          <div>
            <div className="text-3xl font-bold">10,000+</div>
            <div className="text-sm text-slate-600 dark:text-slate-300">Students</div>
          </div>
          <div>
            <div className="text-3xl font-bold">100+</div>
            <div className="text-sm text-slate-600 dark:text-slate-300">Member Schools</div>
          </div>
        </div>
      </section>

      {/* ===== Feature cards (kept) ===== */}
      <section className="section">
        <div className="mx-auto max-w-6xl px-4 grid gap-6 md:grid-cols-3">
          <div className="card p-6 transition hover:-translate-y-0.5 hover:shadow-lg">
            <h3 className="text-lg font-semibold">National Qualifiers</h3>
            <p className="mt-2">
              Run locally under WELO governance, divisions and LearnRight verification.
            </p>
            <Link href="/qualifiers" className="mt-4 inline-block text-blue-600 underline underline-offset-4">
              Learn more
            </Link>
          </div>

          <div className="card p-6 transition hover:-translate-y-0.5 hover:shadow-lg">
            <h3 className="text-lg font-semibold">Member Schools</h3>
            <p className="mt-2">
              Explore participating schools by region and country.
            </p>
            <Link href="/members" className="mt-4 inline-block text-blue-600 underline underline-offset-4">
              Browse directory
            </Link>
          </div>

          <div className="card p-6 transition hover:-translate-y-0.5 hover:shadow-lg">
            <h3 className="text-lg font-semibold">Contact & Resources</h3>
            <p className="mt-2">
              Secretariat, Governing Committee, national representatives and downloads.
            </p>
            <Link href="/contact" className="mt-4 inline-block text-blue-600 underline underline-offset-4">
              Open contact hub
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Partner logos (with hover polish) ===== */}
      <section className="section pt-0">
        <div className="mx-auto max-w-6xl px-4 grid grid-cols-2 sm:grid-cols-4 gap-6 items-center">
          {[
            ['/logos/toefl.svg', 'TOEFL'],
            ['/logos/ets.svg', 'ETS'],
            ['/logos/sul.svg', 'SUL Education'],
            ['/logos/learnright.svg', 'LearnRight'],
          ].map(([src, alt]) => (
            <img
              key={src}
              src={src}
              alt={alt}
              className="h-8 mx-auto opacity-80 hover:opacity-100 transition
                         grayscale hover:grayscale-0"
            />
          ))}
        </div>
      </section>
    </>
  )
}



