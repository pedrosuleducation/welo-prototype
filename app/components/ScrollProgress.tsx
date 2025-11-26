'use client'

import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0

    const update = () => {
      const doc = document.documentElement
      const scrollTop = window.scrollY || doc.scrollTop
      const max = (doc.scrollHeight - window.innerHeight) || 1
      const progress = Math.min(1, Math.max(0, scrollTop / max)) // 0..1
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`
      }
      raf = 0
    }

    const onScrollOrResize = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize)
    return () => {
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full origin-left
                   transition-[transform] duration-75
                   bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400
                   dark:from-blue-400 dark:via-indigo-300 dark:to-sky-300"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}
