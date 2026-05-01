'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'

export default function PageTransition() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const firstRender = useRef(true)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }

    const overlay = overlayRef.current
    if (!overlay) return

    // Sweep in from left, then sweep out to right
    gsap.timeline()
      .set(overlay, { scaleX: 0, transformOrigin: 'left center', display: 'block' })
      .to(overlay, { scaleX: 1, duration: 0.38, ease: 'power3.inOut' })
      .to(overlay, {
        scaleX: 0,
        transformOrigin: 'right center',
        duration: 0.38,
        ease: 'power3.inOut',
        delay: 0.05,
      })
  }, [pathname])

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9997] bg-primary pointer-events-none"
      style={{ transform: 'scaleX(0)' }}
    />
  )
}
