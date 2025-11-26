import Link from 'next/link'

export default function PressPage() {
  return (
    <section className="section">
      <div className="mx-auto max-w-6xl px-4 grid gap-8">
        <header className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold">Press &amp; Partners</h1>
          <p className="mt-4 text-lg">
            Boilerplate, logos, and assets for media, partners, and sponsors. For bespoke requests,
            please contact the WELO Secretariat.
          </p>
        </header>

        {/* Boilerplate */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold">About WELO</h2>
          <p className="mt-2">
            The World English Language Olympics (WELO) is a global competition framework connecting schools
            through standards-aligned English challenges. National qualifiers advance to the UK finals with
            LearnRight-verified results, transparent rankings, and clear country quotas.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Media contact: <a href="mailto:[insert]" className="underline">[insert]</a>
          </p>
        </div>

        {/* Logos */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold">Logos &amp; Brand</h2>
          <p className="mt-2">Use these for editorial coverage. Do not alter colors or aspect ratio.</p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-6 items-center">
            <img src="/logos/welo.svg" alt="WELO" className="logo-dark-ok h-10 mx-auto" />
            <img src="/logos/toefl.svg" alt="TOEFL" className="logo-dark-ok h-10 mx-auto" />
            <img src="/logos/ets.svg" alt="ETS" className="logo-dark-ok h-10 mx-auto" />
            <img src="/logos/learnright.svg" alt="LearnRight" className="logo-dark-ok h-10 mx-auto" />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className="btn btn-outline" href="/media/welo-logo-svg.zip">WELO Logo Pack (SVG)</a>
            <a className="btn btn-outline" href="/media/welo-logo-png.zip">WELO Logo Pack (PNG)</a>
            <a className="btn btn-outline" href="/media/press-kit.zip">Press Kit (ZIP)</a>
          </div>
        </div>

        {/* Partners */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold">Partners</h2>
          <p className="mt-2">
            WELO collaborates with education leaders to deliver fair, verified competitions worldwide.
          </p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-6 items-center">
            <img src="/logos/toefl.svg" alt="TOEFL" className="logo-dark-ok h-8 mx-auto" />
            <img src="/logos/ets.svg" alt="ETS" className="logo-dark-ok h-8 mx-auto" />
            <img src="/logos/sul.svg" alt="SUL Education" className="logo-dark-ok h-8 mx-auto" />
            <img src="/logos/learnright.svg" alt="LearnRight" className="logo-dark-ok h-8 mx-auto" />
          </div>
          <p className="mt-4 text-sm">
            Interested in partnering? <Link href="/contact" className="underline">Contact us</Link>.
          </p>
        </div>
      </div>
    </section>
  )
}
