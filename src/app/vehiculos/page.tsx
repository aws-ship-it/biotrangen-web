'use client'

import { useState } from 'react'
import { SAMPLE_VEHICLES, VEHICLE_CATEGORIES, type Vehicle } from '@/lib/fleet-data'
import VehicleCard from '@/components/fleet/VehicleCard'

type Category = 'alta' | 'media' | 'baja' | 'utilitario'

export default function VehiculosPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'todos'>('todos')

  const filteredVehicles =
    selectedCategory === 'todos'
      ? SAMPLE_VEHICLES
      : SAMPLE_VEHICLES.filter((v) => v.categoria === selectedCategory)

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-primary/10 to-transparent">
        <div className="container-xl">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">
            Catálogo de vehículos
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Explora nuestra completa flota de vehículos disponibles para renting.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="section-padding bg-white">
        <div className="container-xl">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-primary mb-4">Filtrar por categoría</h2>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedCategory('todos')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  selectedCategory === 'todos'
                    ? 'bg-accent text-white'
                    : 'bg-gray-100 text-text hover:bg-gray-200'
                }`}
              >
                Todos
              </button>
              {(Object.entries(VEHICLE_CATEGORIES) as [Category, string][]).map(
                ([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedCategory(key)}
                    className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                      selectedCategory === key
                        ? 'bg-accent text-white'
                        : 'bg-gray-100 text-text hover:bg-gray-200'
                    }`}
                  >
                    {label}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Vehicle grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>

          {filteredVehicles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No se encontraron vehículos en esta categoría.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
