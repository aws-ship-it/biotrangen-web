'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SAMPLE_VEHICLES, RENTAL_PLANS } from '@/lib/fleet-data'
import { FiArrowLeft, FiCheck } from 'react-icons/fi'

interface PageProps {
  params: {
    slug: string
  }
}

export default function VehicleDetailPage({ params }: PageProps) {
  const vehicle = SAMPLE_VEHICLES.find((v) => v.id === params.slug)
  const [selectedDuration, setSelectedDuration] = useState(3)

  if (!vehicle) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary mb-4">Vehículo no encontrado</h1>
          <Link href="/vehiculos">
            <button className="btn-primary">Volver al catálogo</button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-primary/10 to-transparent">
        <div className="container-xl">
          <Link href="/vehiculos" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-4">
            <FiArrowLeft size={20} />
            Volver al catálogo
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-2">
            {vehicle.marca} {vehicle.modelo}
          </h1>
          <p className="text-xl text-gray-600">
            Año {vehicle.fabricacion_anio}
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="section-padding bg-white">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Image viewer (placeholder) */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg overflow-hidden mb-6 h-96 flex items-center justify-center">
              <div className="text-center">
                <p className="text-gray-400 text-lg">Visor de imágenes</p>
                <p className="text-sm text-gray-300 mt-2">
                  Próximamente: Galería de fotos
                </p>
              </div>
            </div>

            {/* Tabs for viewer modes */}
            <div className="flex gap-4 border-b border-gray-200">
              <button className="px-4 py-2 font-semibold text-accent border-b-2 border-accent">
                Galería
              </button>
              <button className="px-4 py-2 font-semibold text-gray-600 hover:text-accent">
                360°
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Specs */}
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-bold text-primary mb-4">Especificaciones</h3>
              <div className="space-y-3 text-gray-600">
                {vehicle.specs?.motor && (
                  <p>
                    <strong>Motor:</strong> {vehicle.specs.motor}
                  </p>
                )}
                {vehicle.specs?.combustible && (
                  <p>
                    <strong>Combustible:</strong> {vehicle.specs.combustible}
                  </p>
                )}
                {vehicle.specs?.transmision && (
                  <p>
                    <strong>Transmisión:</strong> {vehicle.specs.transmision}
                  </p>
                )}
                {vehicle.specs?.capacidad && (
                  <p>
                    <strong>Capacidad:</strong> {vehicle.specs.capacidad}
                  </p>
                )}
              </div>
            </div>

            {/* Duration selector */}
            <div className="bg-white p-6 rounded-lg border-2 border-gray-200 mb-6">
              <h3 className="font-bold text-primary mb-4">Elige el plazo</h3>
              <div className="space-y-2">
                {RENTAL_PLANS.map((plan) => (
                  <button
                    key={plan.duration}
                    onClick={() => setSelectedDuration(plan.duration)}
                    className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all ${
                      selectedDuration === plan.duration
                        ? 'bg-accent text-white'
                        : 'bg-gray-100 text-text hover:bg-gray-200'
                    }`}
                  >
                    {plan.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price and CTA */}
            <div className="bg-accent/5 p-6 rounded-lg mb-6 border-2 border-accent">
              {vehicle.precio_mes ? (
                <>
                  <p className="text-sm text-gray-600 mb-2">Precio estimado</p>
                  <p className="text-3xl font-bold text-accent mb-4">
                    ${vehicle.precio_mes}/mes
                  </p>
                </>
              ) : (
                <p className="text-2xl font-bold text-accent mb-4">A consultar</p>
              )}
              <button className="w-full btn-cta">
                Solicitar cotización
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Plan details */}
      <section className="section-padding bg-gray-50">
        <div className="container-xl">
          <h2 className="text-3xl font-bold text-primary mb-8">
            Qué incluye el plan {RENTAL_PLANS.find((p) => p.duration === selectedDuration)?.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RENTAL_PLANS.find((p) => p.duration === selectedDuration)?.features.map(
              (feature, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-lg">
                  <FiCheck className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-600">{feature}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
