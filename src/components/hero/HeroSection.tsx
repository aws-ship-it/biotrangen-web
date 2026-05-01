'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TITLE_WORDS = ['Movilidad', 'sin', 'límites.']
const SUBTITLE = 'Renting flexible. Flota premium para tu empresa.'

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([])
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const scrollHintRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const video = videoRef.current
    const section = sectionRef.current
    if (!video || !section) return

    // Set initial states invisible
    wordRefs.current.forEach((w) => w && gsap.set(w, { y: 90, opacity: 0 }))
    gsap.set(subtitleRef.current, { y: 40, opacity: 0, filter: 'blur(14px)' })

    const setup = () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=280%',
        pin: true,
        scrub: 1.2,
        onUpdate: (self) => {
          const p = self.progress

          // Video scrub
          if (video.duration) {
            video.currentTime = p * video.duration
          }

          // Scroll hint fades out immediately
          if (scrollHintRef.current) {
            gsap.set(scrollHintRef.current, { opacity: Math.max(0, 1 - p * 8) })
          }

          // Title words — stagger in, each word at p = 0.04 + i*0.08, takes 0.18 to complete
          TITLE_WORDS.forEach((_, i) => {
            const start = 0.04 + i * 0.08
            const wp = Math.max(0, Math.min(1, (p - start) / 0.18))
            const w = wordRefs.current[i]
            if (w) gsap.set(w, { y: (1 - wp) * 90, opacity: wp })
          })

          // Subtitle — in at p=0.38, out toward p=0.85
          const sp = Math.max(0, Math.min(1, (p - 0.38) / 0.18))
          const fade = p > 0.8 ? Math.max(0, 1 - (p - 0.8) / 0.15) : 1
          if (subtitleRef.current) {
            gsap.set(subtitleRef.current, {
              y: (1 - sp) * 40,
              opacity: sp * fade,
              filter: `blur(${(1 - sp) * 14}px)`,
            })
          }
        },
      })
    }

    if (video.readyState >= 1) {
      setup()
    } else {
      video.addEventListener('loadedmetadata', setup, { once: true })
      video.load()
    }

    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video — no autoplay, scrubbed by scroll */}
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/hero-road.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-black/50 z-10" />

      {/* Content */}
      <div className="relative z-20 container-xl flex flex-col items-start justify-center h-full max-w-4xl pt-20">
        <h1
          className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-tight"
          style={{ textShadow: '0 10px 40px rgba(0,0,0,0.5)' }}
        >
          {TITLE_WORDS.map((word, i) => (
            <span
              key={i}
              className="inline-block overflow-hidden align-bottom mr-4"
            >
              <span
                ref={(el) => { wordRefs.current[i] = el }}
                className="inline-block"
              >
                {word}
              </span>
            </span>
          ))}
        </h1>

        <p
          ref={subtitleRef}
          className="text-xl md:text-2xl text-white/90 max-w-2xl font-light leading-relaxed"
          style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
        >
          {SUBTITLE}
        </p>
      </div>

      {/* Scroll hint */}
      <div
        ref={scrollHintRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs tracking-[0.3em] uppercase font-light">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </div>

      {/* Grain */}
      <div
        className="absolute inset-0 z-30 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' seed=\'2\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
        }}
      />
    </section>
  )
}
