'use client'

import UnveilCard from '@/components/fleet/UnveilCard'
import ScrollReveal from '@/components/hero/ScrollReveal'

export default function VehicleUnveilSection() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-xl">
        <ScrollReveal direction="up" className="mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-primary mb-2">
            Flota ampliada
          </h3>
          <p className="text-gray-600">
            Si no encontrás el vehículo que buscás, contanos qué necesitás.
          </p>
        </ScrollReveal>

        {/* Unveil Card */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="max-w-sm">
            <UnveilCard />
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
