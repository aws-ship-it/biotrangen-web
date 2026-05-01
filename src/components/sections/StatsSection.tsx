'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrollReveal from '@/components/hero/ScrollReveal'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: 500, suffix: '+', label: 'Empresas clientes' },
  { value: 12,  suffix: ' años', label: 'De experiencia' },
  { value: 3200, suffix: '+', label: 'Vehículos entregados' },
  { value: 98,  suffix: '%', label: 'Satisfacción' },
]

export default function StatsSection() {
  const numsRef = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    numsRef.current.forEach((el, idx) => {
      if (!el) return
      const target = STATS[idx].value
      const obj = { val: 0 }

      gsap.to(obj, {
        val: target,
        duration: 2.2,
        ease: 'power2.out',
        onUpdate: () => {
          if (el) el.textContent = Math.floor(obj.val).toLocaleString('es-AR')
        },
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      })
    })
  }, [])

  return (
    <section className="py-24 bg-primary-900 relative overflow-hidden">
      {/* Divider line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="container-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {STATS.map((stat, idx) => (
            <ScrollReveal key={idx} direction="up" delay={idx * 0.12}>
              <div className="group">
                <p className="font-heading text-5xl md:text-6xl font-black text-white mb-3 tabular-nums">
                  <span ref={(el) => { numsRef.current[idx] = el }}>0</span>
                  <span className="text-accent">{stat.suffix}</span>
                </p>
                <p className="text-white/30 text-[11px] uppercase tracking-[0.2em] font-light">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
