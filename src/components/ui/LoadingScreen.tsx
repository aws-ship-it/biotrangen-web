'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'

export default function LoadingScreen() {
  const [mounted, setMounted] = useState(true)
  const topRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (sessionStorage.getItem('bt_loaded')) {
      setMounted(false)
      return
    }
    sessionStorage.setItem('bt_loaded', '1')

    const tl = gsap.timeline({ onComplete: () => setMounted(false) })

    tl.from(contentRef.current, {
        opacity: 0,
        scale: 0.92,
        duration: 1.2,
        ease: 'power3.out',
      })
      .from(lineRef.current, {
        scaleX: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        transformOrigin: 'left center',
      }, '-=0.3')
      .from(taglineRef.current, {
        opacity: 0,
        y: 8,
        duration: 0.6,
        ease: 'power2.out',
      }, '-=0.15')
      .to({}, { duration: 1.5 })
      .to(contentRef.current, {
        opacity: 0,
        scale: 1.04,
        duration: 0.4,
        ease: 'power2.in',
      })
      .to(topRef.current, {
        yPercent: -100,
        duration: 0.85,
        ease: 'power3.inOut',
      }, '-=0.15')
      .to(bottomRef.current, {
        yPercent: 100,
        duration: 0.85,
        ease: 'power3.inOut',
      }, '<')

    return () => { tl.kill() }
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 z-[9999]" aria-hidden="true">
      <div ref={topRef} className="absolute top-0 left-0 right-0 h-[51%] bg-primary" />
      <div ref={bottomRef} className="absolute bottom-0 left-0 right-0 h-[51%] bg-primary" />
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        <Image
          src="/logo.png"
          alt="Biotrangen"
          width={220}
          height={80}
          priority
          className="object-contain brightness-0 invert opacity-90"
        />
        <div
          ref={lineRef}
          className="w-32 h-px mt-6 mb-4"
          style={{
            background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)',
          }}
        />
        <p
          ref={taglineRef}
          className="text-white/30 text-[10px] tracking-[0.45em] uppercase font-light"
        >
          Renting Premium
        </p>
      </div>
    </div>
  )
}
