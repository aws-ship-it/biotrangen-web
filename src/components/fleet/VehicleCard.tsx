'use client'

import Image from 'next/image'
import type { Vehicle } from '@/lib/fleet-data'
import { FiUsers, FiSettings, FiCalendar } from 'react-icons/fi'

interface VehicleCardProps {
  vehicle: Vehicle
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <div className="group glass-card rounded-2xl overflow-hidden hover:border-accent/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow-accent/20 h-full flex flex-col">
      {/* Image container */}
      <div className="relative h-52 overflow-hidden bg-gradient-to-b from-primary-800/50 to-primary/80">
        <Image
          src={vehicle.imagen || '/vehicles/unveil.jpeg'}
          alt={`${vehicle.marca} ${vehicle.modelo}`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 320px"
        />
        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-[0.08em] uppercase bg-accent/15 text-accent border border-accent/20 backdrop-blur-sm">
            {vehicle.categoria === 'alta' && 'Alta Gama'}
            {vehicle.categoria === 'media' && 'Media Gama'}
            {vehicle.categoria === 'baja' && 'Baja Gama'}
            {vehicle.categoria === 'utilitario' && 'Utilitario'}
          </span>
        </div>
        {/* Status badge */}
        {vehicle.estado && (
          <div className="absolute top-4 right-4">
            <span className={`px-2.5 py-1 rounded-full text-[9px] font-semibold tracking-wider uppercase backdrop-blur-sm ${
              vehicle.estado === 'Disponible'
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                : vehicle.estado === 'Alquilada'
                ? 'bg-red-500/15 text-red-400 border border-red-500/20'
                : 'bg-white/10 text-white/50 border border-white/10'
            }`}>
              {vehicle.estado}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-heading text-lg font-bold text-white mb-1 group-hover:text-accent transition-colors duration-300">
          {vehicle.marca} {vehicle.modelo}
        </h3>
        <p className="text-white/30 text-sm font-light mb-5">{vehicle.tipo}</p>

        {/* Specs */}
        <div className="flex items-center gap-4 text-white/40 text-xs mb-6 mt-auto">
          {vehicle.specs?.capacidad && (
            <div className="flex items-center gap-1.5">
              <FiUsers className="w-3.5 h-3.5" />
              <span>{vehicle.specs.capacidad}</span>
            </div>
          )}
          {vehicle.specs?.transmision && (
            <div className="flex items-center gap-1.5">
              <FiSettings className="w-3.5 h-3.5" />
              <span>{vehicle.specs.transmision}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <FiCalendar className="w-3.5 h-3.5" />
            <span>{vehicle.fabricacion_anio}</span>
          </div>
        </div>

        {/* Price */}
        {vehicle.precio_mes && (
          <div className="pt-4 border-t border-white/5">
            <div className="flex items-baseline gap-1">
              <span className="text-accent font-heading text-2xl font-bold">
                USD {vehicle.precio_mes.toLocaleString('es-AR')}
              </span>
              <span className="text-white/25 text-sm">/mes</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
