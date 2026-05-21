'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { Vehicle } from '@/lib/fleet-data'
import { FiArrowRight } from 'react-icons/fi'

interface VehicleCardProps {
  vehicle: Vehicle
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const tags = [
    vehicle.estado === 'Disponible' ? 'Nuevo' : null,
    vehicle.fabricacion_anio,
    vehicle.specs?.combustible,
    vehicle.specs?.traccion ? `Tracción ${vehicle.specs.traccion}` : null,
    vehicle.specs?.transmision ? `Transmisión ${vehicle.specs.transmision.toLowerCase()}` : null,
  ].filter(Boolean)

  return (
    <div className="group glass-card rounded-2xl hover:-translate-y-1 h-full flex flex-col pt-4 overflow-visible border border-white/10 hover:border-accent/30 transition-all duration-500">
      {/* Image container — seamless cutout effect */}
      <div className="relative h-48 sm:h-56 bg-transparent flex items-center justify-center">
        <Image
          src={vehicle.imagen || '/images/fleet/unveil.png'}
          alt={`${vehicle.marca} ${vehicle.modelo}`}
          fill
          className="object-contain scale-[1.2] sm:scale-[1.3] -translate-y-4 transition-transform duration-700 group-hover:scale-[1.35] group-hover:-translate-y-6"
          sizes="(max-width: 768px) 100vw, 380px"
        />
      </div>

      {/* Content area */}
      <div className="p-6 flex flex-col flex-1 bg-white/5 backdrop-blur-md rounded-b-2xl border-t border-white/5">
        {/* Title — Marca y Modelo */}
        <h3 className="font-heading text-xl font-bold text-white mb-3">
          {vehicle.modelo}{' '}
          <span className="text-gray-400 font-normal">{vehicle.marca}</span>
        </h3>

        {/* Tags / Badges */}
        <div className="flex flex-wrap gap-2 mb-5">
          {tags.map((tag, i) => (
            <span
              key={i}
              className={`px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase border transition-colors duration-300 ${
                i === 0 && vehicle.estado === 'Disponible'
                  ? 'bg-accent/10 text-accent border-accent/20'
                  : i === 1
                  ? 'bg-white/10 text-white border-white/20'
                  : 'bg-white/5 text-gray-300 border-white/10'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Performance Stats */}
        <div className="space-y-4 mb-6 mt-auto">
          {vehicle.specs?.torque_nm && (
            <div>
              <p className="text-2xl font-bold text-white">
                {vehicle.specs.torque_nm} <span className="text-base font-normal text-gray-400">Nm</span>
              </p>
              <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mt-1">Torque</p>
            </div>
          )}
          {vehicle.specs?.potencia_cv && (
            <div>
              <p className="text-2xl font-bold text-white">
                {vehicle.specs.potencia_cv} <span className="text-base font-normal text-gray-400">CV</span>
              </p>
              <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mt-1">Potencia (CV)</p>
            </div>
          )}
        </div>

        {/* CTA Button — Explora en detalle */}
        <Link
          href={`/vehiculos/${vehicle.id}`}
          className="group/btn w-full py-3.5 rounded-xl border border-white/10 bg-white/5 text-white font-semibold text-sm text-center flex items-center justify-center gap-2 hover:bg-accent hover:text-black hover:border-accent transition-all duration-300"
        >
          Explora en detalle
          <FiArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>
    </div>
  )
}
