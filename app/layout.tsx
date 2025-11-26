import './globals.css'
import Link from 'next/link'
import Header from './components/Header' // ⬅️ uses the sticky header we created
import PageTransition from './components/PageTransition'
import CookieBanner from './components/CookieBanner'
import ScrollProgress from './components/ScrollProgress'
import Toast from './components/Toast'


export const metadata = {
  title: 'WELO – World English Language Olympics',
  description: 'Register schools, access documents, view quotas and rankings.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 bg-black text-white px-3 py-2 rounded"
          href="#main"
        >
          Skip to content
        </a>
        
        <ScrollProgress />   {/* ← progress bar */}
        {/* Sticky header */}
        <Header />

        <main id="main" className="flex-1">
  <PageTransition>
    {children}
  </PageTransition>
</main>

        <footer className="border-t mt-12">
          <div className="mx-auto max-w-6xl px-4 py-8 grid gap-6 md:grid-cols-3 text-sm">
            <div>
              <div className="font-semibold">WELO Secretariat</div>
              <p>Learn Right. Compete Fairly. Celebrate Excellence.</p>
            </div>
            <div>
              <div className="font-semibold">Legal</div>
              <ul className="space-y-1">
                <li><Link href="/privacy">Privacy</Link></li>
                <li><Link href="/cookies">Cookies</Link></li>
                <li><Link href="/terms">Terms of Use</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold">Technical</div>
              <ul className="space-y-1">
                <li><a href="/sitemap.xml">Sitemap</a></li>
                <li><a href="/robots.txt">Robots</a></li>
              </ul>
            </div>
          </div>
          <div className="text-xs text-center py-4 border-t">© {new Date().getFullYear()} WELO</div>
        </footer>
        <CookieBanner />
        <Toast />       {/* ⬅️ toast lives globally */}
      </body>
    </html>
  )
}

