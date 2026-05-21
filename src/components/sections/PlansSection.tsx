'use client'

import { useState } from 'react'

import { RENTAL_PLANS } from '@/lib/fleet-data'
import ScrollReveal from '@/components/hero/ScrollReveal'
import SplitReveal from '@/components/ui/SplitReveal'
import { FiCheck } from 'react-icons/fi'

type ServiceType = 'personal' | 'corporativo' | 'utilitarios'

export default function PlansSection() {
  const [selectedType, setSelectedType] = useState<ServiceType>('corporativo')
  const [selectedDuration, setSelectedDuration] = useState(3)

  const SERVICE_TYPES = {
    personal: 'Personal',
    corporativo: 'Corporativo',
    utilitarios: 'Utilitarios',
  }

  return (
    <section className="section-padding bg-primary relative overflow-hidden">
      {/* Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-glow-accent opacity-20 pointer-events-none" />

      <div className="container-xl relative z-10">
        <ScrollReveal direction="up" className="mb-14">
          <span className="text-accent text-[10px] tracking-[0.5em] uppercase font-light mb-4 block">
            Nuestros Planes
          </span>
          <SplitReveal className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5">
            Planes de Renting
          </SplitReveal>
          <p className="text-lg text-white/40 max-w-2xl font-light leading-relaxed">
            Elige el plan que mejor se adapte a tus necesidades. Disponibles desde 1 hasta 6 años.
          </p>
        </ScrollReveal>

        {/* Service type toggle — glass style */}
        <div className="flex gap-3 mb-10">
          {(Object.entries(SERVICE_TYPES) as [ServiceType, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSelectedType(key)}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-400 ${
                selectedType === key
                  ? 'bg-gradient-to-r from-accent to-accent-500 text-primary-900 shadow-glow-accent'
                  : 'glass text-white/60 hover:text-white hover:border-white/15'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Duration selector — glass */}
        <div className="mb-14 glass-card rounded-2xl p-8 max-w-xl">
          <div className="mb-6">
            <label className="block text-sm font-medium text-white/50 mb-4">
              Duración del plan:{' '}
              <span className="text-accent font-bold text-lg">
                {selectedDuration === 3 ? '3 o + años' : `${selectedDuration} año${selectedDuration > 1 ? 's' : ''}`}
              </span>
            </label>
            <div className="w-64">
              <input
                type="range"
                min="1"
                max="3"
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(Number(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-accent"
              />
            </div>
          </div>

          {/* Duration buttons */}
          <div className="flex flex-wrap gap-3">
            {[
              { value: 1, label: '1 año' },
              { value: 2, label: '2 años' },
              { value: 3, label: '3 o + años' }
            ].map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setSelectedDuration(value)}
                className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                  selectedDuration === value
                    ? 'bg-accent text-primary-900'
                    : 'glass text-white/50 hover:text-white hover:border-white/15'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RENTAL_PLANS.map((plan, idx) => (
            <ScrollReveal
              key={plan.duration}
              direction="up"
              delay={idx * 0.1}
            >
              <div
                className={`glass-card rounded-2xl p-8 transition-all duration-500 hover:-translate-y-1 ${
                  selectedDuration === plan.duration
                    ? 'border-accent/30 shadow-glow-accent/15'
                    : 'hover:border-white/10'
                }`}
              >
                {selectedDuration === plan.duration && (
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-accent/15 text-accent border border-accent/20 mb-6">
                    Recomendado
                  </span>
                )}
                <h3 className="font-heading text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-accent text-sm font-semibold mb-6">{plan.type}</p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-start gap-3">
                      <FiCheck className="text-accent flex-shrink-0 mt-0.5" size={16} />
                      <span className="text-white/40 text-sm font-light">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="https://wa.me/542475472820?text=Hola%2C%20quiero%20consultar%20sobre%20un%20plan%20de%20renting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    selectedDuration === plan.duration
                      ? 'bg-gradient-to-r from-accent to-accent-500 text-primary-900 hover:shadow-glow-accent'
                      : 'glass text-white/60 hover:text-white hover:border-white/15'
                  }`}
                >
                  Consultar por WhatsApp
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
