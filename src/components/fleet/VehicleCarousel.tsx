'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { SAMPLE_VEHICLES, VEHICLE_CATEGORIES, type Vehicle } from '@/lib/fleet-data'
import VehicleCard from './VehicleCard'
import UnveilCard from './UnveilCard'
import ScrollReveal from '@/components/hero/ScrollReveal'
import SplitReveal from '@/components/ui/SplitReveal'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

type Category = 'alta' | 'media' | 'baja' | 'utilitario'

export default function VehicleCarousel() {
  const [activeCategory, setActiveCategory] = useState<Category>('alta')
  const carouselRef = useRef<HTMLDivElement>(null)

  const filteredVehicles = SAMPLE_VEHICLES.filter(
    (v) => v.categoria === activeCategory
  )

  const scroll = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return
    const scrollAmount = 400
    const newScroll =
      direction === 'left'
        ? carouselRef.current.scrollLeft - scrollAmount
        : carouselRef.current.scrollLeft + scrollAmount

    carouselRef.current.scrollTo({
      left: newScroll,
      behavior: 'smooth',
    })
  }

  return (
    <section id="vehiculos" className="section-padding bg-primary relative">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-glow-accent opacity-30 pointer-events-none" />

      <div className="container-xl relative z-10">
        {/* Header */}
        <ScrollReveal direction="up" className="mb-14">
          <span className="text-accent text-[10px] tracking-[0.5em] uppercase font-light mb-4 block">
            Nuestra Flota
          </span>
          <SplitReveal className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5">
            Nuestros vehículos
          </SplitReveal>
          <p className="text-lg text-white/40 max-w-2xl font-light leading-relaxed">
            Contamos con una flota diversa de vehículos de calidad para satisfacer todas tus necesidades de movilidad.
          </p>
        </ScrollReveal>

        {/* Category tabs — glass */}
        <div className="flex gap-3 mb-10 overflow-x-auto pb-2">
          {(Object.entries(VEHICLE_CATEGORIES) as [Category, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-400 ${
                activeCategory === key
                  ? 'bg-gradient-to-r from-accent to-accent-500 text-primary-900 shadow-glow-accent'
                  : 'glass text-white/60 hover:text-white hover:border-white/15'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Desktop: grid 4 columnas — Mobile: carrusel horizontal */}
        <div className="relative group">

          {/* Grid para pantallas grandes */}
          <div className="hidden lg:grid lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-16">
            {filteredVehicles.map((vehicle, idx) => (
              <ScrollReveal key={vehicle.id} direction="up" delay={idx * 0.1}>
                <VehicleCard vehicle={vehicle} />
              </ScrollReveal>
            ))}
            <ScrollReveal key={`unveil-${activeCategory}`} direction="up" delay={filteredVehicles.length * 0.1}>
              <UnveilCard />
            </ScrollReveal>
          </div>

          {/* Carrusel para mobile/tablet */}
          <div
            ref={carouselRef}
            className="lg:hidden flex gap-5 overflow-x-auto scroll-smooth pb-6 pt-14 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {filteredVehicles.map((vehicle, idx) => (
              <ScrollReveal
                key={vehicle.id}
                direction="up"
                delay={idx * 0.1}
                className="flex-shrink-0 w-[80vw] max-w-xs snap-center"
              >
                <VehicleCard vehicle={vehicle} />
              </ScrollReveal>
            ))}
            <ScrollReveal
              key={`unveil-${activeCategory}`}
              direction="up"
              delay={filteredVehicles.length * 0.1}
              className="flex-shrink-0 w-[80vw] max-w-xs snap-center"
            >
              <UnveilCard />
            </ScrollReveal>
          </div>

          {/* Flechas para mobile */}
          <button
            onClick={() => scroll('left')}
            className="absolute -left-4 top-1/2 -translate-y-1/2 lg:hidden flex items-center justify-center w-10 h-10 rounded-full glass text-white/70 hover:text-accent transition-all duration-300"
            aria-label="Anterior"
          >
            <FiChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute -right-4 top-1/2 -translate-y-1/2 lg:hidden flex items-center justify-center w-10 h-10 rounded-full glass text-white/70 hover:text-accent transition-all duration-300"
            aria-label="Siguiente"
          >
            <FiChevronRight size={20} />
          </button>
        </div>

        {/* CTA */}
        <ScrollReveal direction="up" className="mt-14 text-center">
          <Link href="/vehiculos">
            <button className="btn-primary text-base px-10 py-4">
              Ver catálogo completo
            </button>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}
