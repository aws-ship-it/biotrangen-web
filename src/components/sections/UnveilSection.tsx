'use client'

import Link from 'next/link'
import ScrollReveal from '../hero/ScrollReveal'
import SplitReveal from '../ui/SplitReveal'
import { FiArrowRight } from 'react-icons/fi'

export default function UnveilSection() {
  return (
    <section className="section-padding bg-primary-900 relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-glow-accent opacity-15 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-glow-accent opacity-10 pointer-events-none" />
      {/* Top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container-xl relative z-10">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-accent text-[10px] tracking-[0.5em] uppercase font-light mb-6 block">
              A tu medida
            </span>
            <SplitReveal className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              ¿No encontrás lo que buscás?
            </SplitReveal>

            <p className="text-xl text-white/40 font-light mb-5 leading-relaxed">
              Descubrí soluciones <span className="text-accent font-semibold">a tu medida</span>.
              En Biotrangen, el vehículo ideal siempre existe.
            </p>

            <p className="text-base text-white/25 font-light leading-relaxed max-w-2xl mx-auto">
              Nuestra flota corporativa cuenta con decenas de opciones. Si no ves lo que necesitás,
              <span className="text-accent/70 font-medium"> nuestros especialistas en movilidad </span>
              encontrarán la solución perfecta para tu empresa.
            </p>
          </div>
        </ScrollReveal>

        {/* CTA Buttons */}
        <ScrollReveal delay={0.2}>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link
              href="/contacto"
              className="group flex items-center gap-3 px-10 py-4 rounded-xl bg-gradient-to-r from-accent to-accent-500 text-primary-900 font-bold text-base transition-all duration-400 hover:shadow-glow-accent hover:-translate-y-0.5"
            >
              Consultá sin compromiso
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={18} />
            </Link>

            <a
              href="tel:+5492262XXX"
              className="flex items-center gap-3 px-10 py-4 rounded-xl glass text-white/60 hover:text-white font-semibold text-base transition-all duration-400 hover:border-accent/30 hover:-translate-y-0.5"
            >
              Llamanos ahora
            </a>
          </div>
        </ScrollReveal>

        {/* Trust indicators */}
        <ScrollReveal delay={0.4}>
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { value: '42+', label: 'Vehículos en flota' },
              { value: '1+', label: 'Desde 1 año de contrato' },
              { value: '48h', label: 'Respuesta garantizada' },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="font-heading text-4xl font-black text-accent mb-2">{item.value}</div>
                <p className="text-white/30 text-sm font-light">{item.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
