'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

type MenuItem = { label: string; href: string }
type MenuGroup = { label: string; href: string; items?: MenuItem[] }

const NAV: MenuGroup[] = [
  {
    label: 'About WELO',
    href: '/about',
    items: [
      { label: 'Our Mission', href: '/about/mission' },
      { label: 'Governing Committee', href: '/about/governing-committee' },
      { label: 'The WELO Journey', href: '/about/journey' },
      { label: 'Partners', href: '/about/partners' },
      { label: 'News', href: '/about/news' },
      { label: 'Documents & Policies', href: '/about/documents' },
      { label: 'Media Hub', href: '/about/media' },
    ],
  },
  {
    label: 'National Qualifiers',
    href: '/qualifiers',
    items: [
      { label: 'About National Qualifiers', href: '/qualifiers/about' },
      { label: 'Documents', href: '/qualifiers/documents' },
    ],
  },
  {
    label: 'Member Schools',
    href: '/members',
    items: [
      { label: 'Member School Directory', href: '/members' },
      { label: 'School Rankings', href: '/members/rankings' },
      { label: 'Become a Member School', href: '/members/apply' },
      { label: 'Member Access (My WELO)', href: '/members/login' },
    ],
  },
  {
    label: 'Students',
    href: '/students',
    items: [
      { label: 'Student Dashboard (Login)', href: '/students/login' },
      { label: 'Student Rankings', href: '/students/rankings' },
      { label: 'LearnRight for Students', href: '/students/learnright' },
    ],
  },
  {
    label: 'WELO Finals',
    href: '/finals',
    items: [
      { label: 'Finals 2027', href: '/finals/2027' },
      { label: 'Finals 2028', href: '/finals/2028' },
      { label: 'Finals 2029', href: '/finals/2029' },
    ],
  },
  {
    label: 'LearnRight',
    href: '/learnright',
    items: [
      { label: 'About LearnRight', href: '/learnright/about' },
      { label: 'Verification Process', href: '/learnright/verification' },
      { label: 'Certificates', href: '/learnright/certificates' },
      { label: 'Integrity Reports', href: '/learnright/integrity' },
    ],
  },
  {
    label: 'Contact',
    href: '/contact',
    items: [
      { label: 'WELO Secretariat', href: '/contact#secretariat' },
      { label: 'National Representatives Directory', href: '/contact#representatives' },
      { label: 'General Contact Form', href: '/contact#form' },
    ],
  },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number | null>(null)
  const [onLightBg, setOnLightBg] = useState(false) // ← auto-contrast flag at top
  const navRef = useRef<HTMLDivElement>(null)

  // ---------- Scroll state (solid header when scrolled) ----------
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // ---------- Auto-contrast: detect light/dark under the header ----------
  useEffect(() => {
    let raf = 0
    const getBgColor = (el: Element | null): string | null => {
      while (el && el instanceof Element) {
        const cs = window.getComputedStyle(el)
        const bg = cs.backgroundColor
        if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return bg
        el = el.parentElement
      }
      return null
    }
    const parse = (c: string) => {
      // rgb(a) -> [r,g,b,a]
      const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i)
      if (!m) return [255, 255, 255, 1] as [number, number, number, number]
      return [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10), m[4] ? parseFloat(m[4]) : 1] as [number, number, number, number]
    }
    const luminance = (r: number, g: number, b: number) => {
      const srgb = [r, g, b].map((v) => {
        v /= 255
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
      })
      return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2]
    }

    const measure = () => {
      // Only care when header is transparent (top of page)
      if (scrolled) {
        setOnLightBg(false)
        return
      }
      const header = document.querySelector('header')
      if (!header) return
      const rect = header.getBoundingClientRect()
      const x = Math.round(window.innerWidth / 2)
      const y = Math.round(rect.top + rect.height / 2)
      const el = document.elementFromPoint(x, Math.max(1, y)) // avoid 0
      const bg = getBgColor(el)
      if (!bg) {
        setOnLightBg(true) // default to dark links if unknown
        return
      }
      const [r, g, b] = parse(bg)
      const L = luminance(r, g, b)
      // threshold ~0.75: higher -> very light
      setOnLightBg(L > 0.75)
    }

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(measure)
    }
    const onResize = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [scrolled])

  // ---------- Dark mode persistence ----------
  useEffect(() => {
    const saved = localStorage.getItem('welo_theme')
    if (saved === 'dark') document.documentElement.classList.add('dark')
  }, [])
  const toggleTheme = () => {
    const html = document.documentElement
    const isDark = html.classList.toggle('dark')
    localStorage.setItem('welo_theme', isDark ? 'dark' : 'light')
  }

  // ---------- Hover intent (forgiving dropdowns) ----------
  const openTimer = useRef<number | null>(null)
  const closeTimer = useRef<number | null>(null)
  const OPEN_DELAY = 90
  const CLOSE_DELAY = 180
  const clearTimers = () => {
    if (openTimer.current) window.clearTimeout(openTimer.current)
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    openTimer.current = null
    closeTimer.current = null
  }
  const scheduleOpen = (idx: number) => {
    clearTimers()
    openTimer.current = window.setTimeout(() => setOpenIdx(idx), OPEN_DELAY)
  }
  const scheduleClose = () => {
    clearTimers()
    closeTimer.current = window.setTimeout(() => setOpenIdx(null), CLOSE_DELAY)
  }

  // ---------- Colors ----------
  // At top (transparent): auto switch based on background. After scroll: dark links.
  const topLinkColor = onLightBg
    ? 'text-slate-900 hover:text-slate-950'
    : 'text-white hover:text-white/90'
  const scrolledLinkColor = 'text-slate-800 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white'
  const linkColor = scrolled ? scrolledLinkColor : topLinkColor

  return (
    <header
      className={[
        'sticky top-0 z-50 transition-all duration-300',
        scrolled
          ? 'backdrop-blur bg-white/85 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-700 shadow-[0_2px_10px_rgba(0,0,0,0.08)]'
          : 'bg-transparent border-b border-transparent',
      ].join(' ')}
    >
      <div className="mx-auto max-w-6xl px-4">
        {/* Row */}
        <div className="flex items-center justify-between gap-4 py-3">
          {/* Logo (PNG) — large at top, shrinks on scroll; crisp edges */}
          <Link href="/" className="flex items-center">
            <img
              src="/logos/welo-logo.png"
              alt="WELO logo"
              className={[
                'transition-all duration-500 ease-out w-auto object-contain select-none',
                scrolled ? 'h-16 sm:h-20 md:h-24' : 'h-24 sm:h-28 md:h-32',
              ].join(' ')}
              style={{
                imageRendering: 'crisp-edges',
                WebkitFontSmoothing: 'antialiased',
                transform: 'translateZ(0)',
              }}
            />
          </Link>

          {/* Desktop nav */}
          <div ref={navRef} className="hidden lg:flex items-center gap-6">
            <nav aria-label="Main navigation">
              <ul className="flex items-center gap-6 text-[17px] font-medium tracking-wide">
                {NAV.map((group, idx) => {
                  const hasChildren = (group.items ?? []).length > 0
                  const isOpen = openIdx === idx
                  return (
                    <li
                      key={group.label}
                      className="relative"
                      onMouseEnter={() => (hasChildren ? scheduleOpen(idx) : undefined)}
                      onMouseLeave={() => (hasChildren ? scheduleClose() : undefined)}
                      onFocus={() => (hasChildren ? setOpenIdx(idx) : undefined)}
                      onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenIdx(null)
                      }}
                    >
                      <div className="flex items-center gap-1">
                        <Link
                          href={group.href}
                          className={[
                            'relative inline-block px-2 py-2 rounded-md',
                            linkColor,
                            'after:absolute after:left-2 after:right-2 after:-bottom-1 after:h-[3px]',
                            'after:scale-x-0 hover:after:scale-x-100 after:bg-current',
                            'after:transition-transform after:duration-200 after:origin-left',
                          ].join(' ')}
                          onClick={() => setOpenIdx(null)}
                        >
                          {group.label}
                        </Link>
                        {hasChildren && (
                          <button
                            aria-haspopup="menu"
                            aria-expanded={isOpen}
                            onClick={() => setOpenIdx(isOpen ? null : idx)}
                            className={[
                              'px-2 py-2 rounded-md',
                              scrolled
                                ? 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                                : onLightBg
                                  ? 'text-slate-900 hover:text-slate-950'
                                  : 'text-white/90 hover:text-white',
                            ].join(' ')}
                            title="Open submenu"
                          >
                            ▾
                          </button>
                        )}
                      </div>

                      {/* Safety buffer between trigger and panel */}
                      {hasChildren && isOpen && (
                        <div
                          className="absolute left-0 right-0 h-3"
                          style={{ top: '100%' }}
                          onMouseEnter={() => clearTimers()}
                          onMouseLeave={() => scheduleClose()}
                        />
                      )}

                      {/* Dropdown panel */}
                      {hasChildren && isOpen && (
                        <div
                          className="absolute left-0 mt-3 w-[320px] rounded-xl border z-[60]
                                     bg-white dark:bg-slate-900
                                     border-slate-200 dark:border-slate-700
                                     shadow-xl ring-1 ring-black/5 dark:ring-white/5 p-2"
                          role="menu"
                          onMouseEnter={() => clearTimers()}
                          onMouseLeave={() => scheduleClose()}
                        >
                          {(group.items ?? []).map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="block rounded-lg px-3 py-2 text-[15px]
                                         text-slate-800 hover:bg-slate-50
                                         dark:text-slate-200 dark:hover:bg-slate-800"
                              role="menuitem"
                              onClick={() => setOpenIdx(null)}
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </nav>

            {/* Dark mode (desktop) */}
            <button
              onClick={toggleTheme}
              className={[
                'px-3 py-2 text-sm rounded-lg border transition',
                scrolled
                  ? 'border-slate-300 hover:bg-slate-100 text-slate-700 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800'
                  : onLightBg
                    ? 'border-slate-300 text-slate-800 hover:bg-white/20'
                    : 'border-white/50 text-white hover:bg-white/10',
              ].join(' ')}
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              🌓
            </button>
          </div>

          {/* Mobile controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={[
                'px-3 py-2 text-sm rounded-lg border transition',
                scrolled
                  ? 'border-slate-300 hover:bg-slate-100 text-slate-700 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800'
                  : onLightBg
                    ? 'border-slate-300 text-slate-800 hover:bg-white/20'
                    : 'border-white/50 text-white hover:bg-white/10',
              ].join(' ')}
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              🌓
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className={[
                'px-3 py-2 text-sm rounded-lg border transition',
                scrolled
                  ? 'border-slate-300 hover:bg-slate-100 text-slate-700 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800'
                  : onLightBg
                    ? 'border-slate-300 text-slate-800 hover:bg-white/20'
                    : 'border-white/50 text-white hover:bg-white/10',
              ].join(' ')}
              aria-label="Toggle menu"
              title="Toggle menu"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile menu (solid, high contrast) */}
        {mobileOpen && (
          <div className="lg:hidden pb-3">
            <nav
              aria-label="Mobile navigation"
              className="rounded-xl border border-slate-200 dark:border-slate-700
                         bg-white dark:bg-slate-900 p-2"
            >
              <ul className="text-base font-medium tracking-wide">
                {NAV.map((group, idx) => {
                  const hasChildren = (group.items ?? []).length > 0
                  const isOpen = mobileOpenIdx === idx
                  return (
                    <li key={group.label} className="border-b last:border-b-0 border-slate-200 dark:border-slate-700">
                      <div className="flex items-center justify-between">
                        <Link
                          href={group.href}
                          className="block px-3 py-3 text-slate-800 dark:text-slate-100"
                          onClick={() => setMobileOpen(false)}
                        >
                          {group.label}
                        </Link>
                        {hasChildren && (
                          <button
                            className="px-3 py-3 text-slate-500 dark:text-slate-300"
                            aria-expanded={isOpen}
                            onClick={() => setMobileOpenIdx(isOpen ? null : idx)}
                          >
                            {isOpen ? '▴' : '▾'}
                          </button>
                        )}
                      </div>
                      {hasChildren && isOpen && (
                        <div className="pb-2">
                          {(group.items ?? []).map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="block px-6 py-2 text-[15px] text-slate-700 hover:bg-slate-50
                                         dark:text-slate-200 dark:hover:bg-slate-800 rounded-lg"
                              onClick={() => setMobileOpen(false)}
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}












