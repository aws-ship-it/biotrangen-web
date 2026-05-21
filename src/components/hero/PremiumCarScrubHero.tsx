'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── EDITABLE CONSTANTS ────────────────────────────────────────────────────────
const VIDEO_SRC     = '/hero/hero-scrub.mp4'               // ← video optimizado (all-keyframe, sin audio)
const SCROLL_HEIGHT = '520vh'                              // ← duración del scroll (más vh = más lento)
const MOBILE_BP     = 768                                  // ← ancho para activar fallback mobile
// ──────────────────────────────────────────────────────────────────────────────

interface CopyLayer {
  eyebrow: string | null
  title: string
  sub: string
  in: [number, number]
  out: [number, number] | null  // null = copy final, no desaparece
}

// ─── NARRATIVE COPY ────────────────────────────────────────────────────────────
// Cada objeto = un "capítulo" del video.
// in/out = [inicio, fin] como fracción de progreso 0→1
// Ajustá estos valores para sincronizar con los momentos del video.
const COPY_LAYERS: CopyLayer[] = [
  {
    eyebrow: 'BIOTRANGEN RENTING',
    title:   'Auto Premium.',
    sub:     'La experiencia comienza antes de subir.',
    in:  [-0.1, 0],
    out: [0.18, 0.26],
  },
  {
    eyebrow: 'CIUDAD',
    title:   'Para la ciudad.',
    sub:     'Rendimiento urbano sin compromisos.',
    in:  [0.25, 0.35],
    out: [0.41, 0.49],
  },
  {
    eyebrow: 'AVENTURA',
    title:   'Para los límites.',
    sub:     'Donde termine el asfalto, empezás vos.',
    in:  [0.45, 0.55],
    out: [0.61, 0.69],
  },
  {
    eyebrow: 'TECNOLOGÍA',
    title:   'El futuro al volante.',
    sub:     'Eléctrico. Conectado. Tuyo.',
    in:  [0.65, 0.75],
    out: [0.81, 0.88],
  },
  {
    eyebrow: null,
    title:   'Un viaje.',
    sub:     'Mil formas de vivirlo.',
    in:  [0.89, 0.97],
    out: null,
  },
]
// ──────────────────────────────────────────────────────────────────────────────

function getLayerStyle(layer: CopyLayer, p: number): { opacity: number; y: number } {
  const [inStart, inEnd] = layer.in
  if (p < inStart) return { opacity: 0, y: 35 }

  if (p <= inEnd) {
    const t = inStart === inEnd ? 1 : (p - inStart) / (inEnd - inStart)
    return { opacity: t, y: (1 - t) * 35 }
  }

  // fully visible
  if (!layer.out) return { opacity: 1, y: 0 }

  const [outStart, outEnd] = layer.out
  if (p < outStart) return { opacity: 1, y: 0 }

  const t = Math.min(1, (p - outStart) / (outEnd - outStart))
  return { opacity: 1 - t, y: t * -25 }
}

export default function PremiumCarScrubHero() {
  const wrapperRef  = useRef<HTMLDivElement>(null)
  const videoRef    = useRef<HTMLVideoElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const hintRef     = useRef<HTMLDivElement>(null)
  const layerRefs   = useRef<(HTMLDivElement | null)[]>([])
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([])
  const [isMobile, setIsMobile] = useState(false)

  // Detect mobile on mount
  useEffect(() => {
    setIsMobile(window.innerWidth < MOBILE_BP || window.matchMedia('(pointer: coarse)').matches)
  }, [])

  useEffect(() => {
    if (isMobile) return // mobile usa autoplay, sin scrub

    const video   = videoRef.current
    const wrapper = wrapperRef.current
    if (!video || !wrapper) return

    // Pause immediately to prevent autoplay flash
    video.pause()

    // Initialise all copy layers invisible
    layerRefs.current.forEach((el) => el && gsap.set(el, { opacity: 0, y: 35 }))
    gsap.set(hintRef.current, { opacity: 1 })

    // ── Smooth scrub with RAF buffering ──────────────────────────────
    let targetTime = 0
    let rafId: number | null = null

    const seekSmooth = () => {
      if (!video.duration || !isFinite(video.duration)) {
        rafId = requestAnimationFrame(seekSmooth)
        return
      }
      // Only seek if the difference is meaningful (> half a frame)
      const frameDuration = 1 / 24
      if (Math.abs(video.currentTime - targetTime) > frameDuration * 0.5) {
        video.currentTime = targetTime
      }
      rafId = null
    }

    const setupScrub = () => {
      ScrollTrigger.create({
        trigger: wrapper,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const p = self.progress

          // ── Video scrub (RAF-buffered) ──────────────────────────────
          if (video.duration && isFinite(video.duration)) {
            targetTime = p * video.duration
            if (!rafId) {
              rafId = requestAnimationFrame(seekSmooth)
            }
          }

          // ── Progress bar ───────────────────────────────────────────
          gsap.set(progressRef.current, { scaleX: p, transformOrigin: 'left' })

          // ── Scroll hint ────────────────────────────────────────────
          gsap.set(hintRef.current, { opacity: Math.max(0, 1 - p * 12) })

          // ── Chapter dots ───────────────────────────────────────────
          COPY_LAYERS.forEach((layer, i) => {
            const [inStart] = layer.in
            const active = p >= inStart && (layer.out ? p < layer.out[1] : true)
            gsap.set(chapterRefs.current[i], {
              scale: active ? 1.4 : 1,
              backgroundColor: active ? '#E8A020' : 'rgba(255,255,255,0.3)',
            })
          })

          // ── Copy layers ────────────────────────────────────────────
          COPY_LAYERS.forEach((layer, i) => {
            const { opacity, y } = getLayerStyle(layer, p)
            gsap.set(layerRefs.current[i], { opacity, y })
          })
        },
      })
    }

    if (video.readyState >= 1) {
      setupScrub()
    } else {
      video.addEventListener('loadedmetadata', setupScrub, { once: true })
      video.load()
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [isMobile])

  return (
    // Outer wrapper defines total scroll distance (mobile = 100vh, desktop = full scrub height)
    <div ref={wrapperRef} style={{ height: isMobile ? '100svh' : SCROLL_HEIGHT }} className="relative">

      {/* ── Sticky viewport ─────────────────────────────────────────── */}
      <section className="sticky top-0 w-full h-screen overflow-hidden bg-black">

        {/* Video — desktop scrub */}
        {!isMobile && (
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover z-0"
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        )}

        {/* Video — mobile autoplay fallback */}
        {isMobile && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover z-0"
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        )}

        {/* Multi-layer overlay: top dark + bottom vignette */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-transparent to-black/70 pointer-events-none" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/40 via-transparent to-transparent pointer-events-none" />

        {/* ── Copy layers ─────────────────────────────────────────── */}
        {!isMobile && COPY_LAYERS.map((layer, i) => (
          <div
            key={i}
            ref={(el) => { layerRefs.current[i] = el }}
            className="absolute inset-0 z-20 flex flex-col justify-center px-10 md:px-20 lg:px-32 pointer-events-none"
            style={{ opacity: 0 }}
          >
            {layer.eyebrow && (
              <span className="text-accent text-[10px] tracking-[0.5em] uppercase font-light mb-6 block">
                {layer.eyebrow}
              </span>
            )}
            <h2
              className="font-heading text-5xl md:text-7xl lg:text-[92px] font-black text-white leading-[0.92] mb-5 max-w-2xl"
              style={{ letterSpacing: '-0.03em' }}
            >
              {layer.title}
            </h2>
            <p className="font-body text-base md:text-lg text-white/50 font-light max-w-md leading-relaxed">
              {layer.sub}
            </p>
          </div>
        ))}

        {/* Mobile — copy estático */}
        {isMobile && (
          <div className="absolute inset-0 z-20 flex flex-col justify-end px-6 pb-16 pointer-events-none">
            <span className="text-accent text-[10px] tracking-[0.5em] uppercase font-light mb-4 block">
              BIOTRANGEN RENTING
            </span>
            <h2
              className="font-heading text-4xl font-black text-white leading-[0.95] mb-4"
              style={{ letterSpacing: '-0.03em' }}
            >
              Movilidad<br />sin límites.
            </h2>
            <p className="font-body text-sm text-white/60 font-light leading-relaxed max-w-xs">
              Renting vehicular premium para tu empresa o uso personal.
            </p>
            <a
              href="https://wa.me/542475472820?text=Hola%2C%20quiero%20consultar%20sobre%20renting%20vehicular"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block w-full text-center py-4 rounded-2xl bg-gradient-to-r from-accent to-amber-500 text-black font-bold text-base"
            >
              Consultar por WhatsApp
            </a>
          </div>
        )}

        {/* ── Chapter dots ────────────────────────────────────────── */}
        {!isMobile && (
          <div className="absolute right-8 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-3">
            {COPY_LAYERS.map((_, i) => (
              <div
                key={i}
                ref={(el) => { chapterRefs.current[i] = el }}
                className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                style={{ backgroundColor: 'rgba(255,255,255,0.3)' }}
              />
            ))}
          </div>
        )}

        {/* ── Scroll hint ─────────────────────────────────────────── */}
        {!isMobile && (
          <div
            ref={hintRef}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3 pointer-events-none"
          >
            <span className="text-white/30 text-[10px] tracking-[0.4em] uppercase font-light">
              Scroll
            </span>
            <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
          </div>
        )}

        {/* ── Progress bar ────────────────────────────────────────── */}
        <div className="absolute bottom-0 left-0 right-0 z-30 h-px bg-white/10">
          <div
            ref={progressRef}
            className="h-full bg-accent"
            style={{ transform: 'scaleX(0)', transformOrigin: 'left' }}
          />
        </div>
      </section>
    </div>
  )
}
