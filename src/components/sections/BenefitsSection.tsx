'use client'

import { useEffect, useRef } from 'react'
import { FiTool, FiShield, FiTrendingUp } from 'react-icons/fi'
import gsap from 'gsap'
import ScrollReveal from '@/components/hero/ScrollReveal'
import SplitReveal from '@/components/ui/SplitReveal'

const BENEFITS = [
  {
    icon: FiTool,
    title: 'Mantenimiento',
    description: 'Cobertura completa de mantenimiento preventivo y correctivo sin costos adicionales.',
  },
  {
    icon: FiShield,
    title: 'Seguro cubierto',
    description: 'Protección integral con seguros todo riesgo.',
  },
  {
    icon: FiTrendingUp,
    title: 'Sin inmovilización',
    description: 'Accede a vehículos premium sin invertir grandes sumas de dinero inicialmente.',
  },
]

export default function BenefitsSection() {
  const iconsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    iconsRef.current.forEach((icon, idx) => {
      if (icon) {
        gsap.fromTo(
          icon,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            delay: idx * 0.2,
            ease: 'back.out',
          }
        )

        gsap.to(icon, {
          y: -8,
          duration: 3 + idx,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }
    })
  }, [])

  return (
    <section className="section-padding bg-primary-900 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-glow-accent opacity-20 pointer-events-none" />

      <div className="container-xl relative z-10">
        <ScrollReveal direction="up" className="mb-16 text-center">
          <span className="text-accent text-[10px] tracking-[0.5em] uppercase font-light mb-4 block">
            Nuestras ventajas
          </span>
          <SplitReveal className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5">
            ¿Por qué elegirnos?
          </SplitReveal>
          <p className="text-lg text-white/40 max-w-2xl mx-auto font-light leading-relaxed">
            Ofrecemos soluciones de renting que se adaptan a tu presupuesto y necesidades.
          </p>
        </ScrollReveal>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon

            return (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.15}>
                <div
                  className="glass-card rounded-2xl p-10 text-center group hover:border-accent/20 hover:-translate-y-1 transition-all duration-500"
                  ref={(el) => {
                    if (el) iconsRef.current[idx] = el
                  }}
                >
                  {/* Icon */}
                  <div className="relative mb-8 inline-flex">
                    <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center border border-accent/15 group-hover:bg-accent/15 group-hover:border-accent/30 transition-all duration-500">
                      <Icon className="text-accent" size={36} strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-heading text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed font-light">
                    {benefit.description}
                  </p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
