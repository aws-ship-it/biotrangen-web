'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrollReveal from '../hero/ScrollReveal'
import SplitReveal from '../ui/SplitReveal'
import { FiTruck, FiFileText, FiClock, FiPhone } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  {
    value: 37,
    suffix: '+',
    label: 'Vehículos en flota',
    icon: FiTruck,
  },
  {
    value: 1,
    suffix: '+',
    label: 'Contratos desde 1 año',
    icon: FiFileText,
  },
  {
    value: 48,
    suffix: 'HS',
    label: 'Rta en 48hs',
    icon: FiClock,
  },
]

export default function UnveilSection() {
  const numsRef = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    numsRef.current.forEach((el, idx) => {
      if (!el) return
      const target = STATS[idx].value
      const obj = { val: 0 }

      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: 'power2.out',
        onUpdate: () => {
          if (el) el.textContent = Math.floor(obj.val).toString()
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
    <section className="section-padding bg-primary-900 relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-glow-accent opacity-15 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-glow-accent opacity-10 pointer-events-none" />
      {/* Top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container-xl relative z-10">
        {/* Title */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent text-[10px] tracking-[0.5em] uppercase font-light mb-6 block">
              ¿No encontrás lo que buscás?
            </span>
            <SplitReveal className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Consultanos
            </SplitReveal>
            <p className="text-xl text-white/40 font-light leading-relaxed">
              Nuestra flota corporativa cuenta con decenas de opciones.{' '}
              <span className="text-accent font-semibold">Nuestros especialistas en movilidad</span>{' '}
              encontrarán la solución perfecta para tu empresa.
            </p>
          </div>
        </ScrollReveal>

        {/* Stats Grid */}
        <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
            {STATS.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-8 text-center group hover:border-accent/20 hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-accent/10 flex items-center justify-center border border-accent/15 group-hover:bg-accent/15 group-hover:border-accent/30 transition-all duration-500">
                    <Icon className="text-accent" size={28} strokeWidth={1.5} />
                  </div>
                  <p className="font-heading text-5xl font-black text-white mb-2 tabular-nums">
                    <span ref={(el) => { numsRef.current[idx] = el }}>0</span>
                    <span className="text-accent">{stat.suffix}</span>
                  </p>
                  <p className="text-white/40 text-sm font-light">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </ScrollReveal>

        {/* WhatsApp CTA */}
        <ScrollReveal delay={0.4}>
          <div className="text-center">
            <a
              href="https://wa.me/542475472820?text=Hola%2C%20quiero%20consultar%20sobre%20renting%20vehicular"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 px-10 py-5 rounded-2xl glass hover:border-accent/30 transition-all duration-500 hover:-translate-y-0.5"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center border border-accent/20 group-hover:bg-accent/20 transition-all duration-300">
                <FiPhone className="text-accent" size={22} />
              </div>
              <div className="text-left">
                <p className="text-white/40 text-xs font-light uppercase tracking-wider">WhatsApp</p>
                <p className="text-white font-heading text-2xl font-bold group-hover:text-accent transition-colors duration-300">
                  2475-47-2820
                </p>
              </div>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
