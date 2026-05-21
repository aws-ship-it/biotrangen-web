'use client'

import Image from 'next/image'
import type { Vehicle } from '@/lib/fleet-data'
import { FiArrowRight } from 'react-icons/fi'

interface VehicleCardProps {
  vehicle: Vehicle
}

const WA_BASE = 'https://wa.me/542475472820?text=Hola%2C%20quiero%20consultar%20sobre%20el%20'

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const isNew = vehicle.estado === 'Disponible'

  const tags = [
    isNew ? 'Nuevo' : null,
    vehicle.fabricacion_anio,
    vehicle.specs?.combustible,
    vehicle.specs?.traccion ? `Tracción ${vehicle.specs.traccion}` : null,
    vehicle.specs?.transmision ? `Transmisión ${vehicle.specs.transmision}` : null,
  ].filter(Boolean) as string[]

  return (
    <div className="group relative flex flex-col transition-all duration-500 hover:-translate-y-5">

      {/*
        Auto: PNG transparente, grande, alineado al fondo.
        Flota sobre el fondo oscuro de la página.
        h-56 = 224px — suficiente para que el auto sea imponente.
      */}
      <div className="relative h-56 z-10">
        <Image
          src={vehicle.imagen || '/images/fleet/unveil.png'}
          alt={`${vehicle.marca} ${vehicle.modelo}`}
          fill
          className="object-contain object-bottom
                     drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)]
                     transition-transform duration-700
                     group-hover:scale-[1.06] group-hover:-translate-y-3"
          sizes="(max-width: 768px) 100vw, 320px"
        />
      </div>

      {/*
        Card blanca:
        -mt-20 = sube 80px bajo el auto → las ruedas parecen "apoyarse" en la card.
        El gradiente de 80px borra el borde duro entre el auto y la card blanca.
      */}
      <div
        className="rounded-2xl flex flex-col flex-1
                   shadow-[0_8px_32px_rgba(0,0,0,0.16)]
                   group-hover:shadow-[0_32px_80px_rgba(0,0,0,0.30)]
                   transition-shadow duration-500"
        style={{
          marginTop: '-80px',
          background: 'linear-gradient(to bottom, transparent 0px, #ffffff 80px)',
        }}
      >
        <div className="pt-24 px-5 pb-5 flex flex-col flex-1">

          {/* Modelo + Marca */}
          <h3 className="text-[1.15rem] font-bold text-gray-900 mb-2.5 leading-tight">
            {vehicle.modelo}{' '}
            <span className="font-normal text-gray-400">{vehicle.marca}</span>
          </h3>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {tags.map((tag, i) => (
              <span
                key={i}
                className={`px-2.5 py-[3px] rounded-full text-[10px] font-semibold uppercase tracking-wide ${
                  tag === 'Nuevo'
                    ? 'bg-emerald-500 text-white'
                    : i === (isNew ? 1 : 0)
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-600 border border-gray-200'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="space-y-2.5 mb-5 mt-auto">
            {vehicle.specs?.torque_nm && (
              <div>
                <p className="text-[1.4rem] font-bold text-gray-900 leading-none">
                  {vehicle.specs.torque_nm}{' '}
                  <span className="text-sm font-normal text-gray-400">Nm</span>
                </p>
                <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold mt-0.5">Torque</p>
              </div>
            )}
            {vehicle.specs?.potencia_cv && (
              <div>
                <p className="text-[1.4rem] font-bold text-gray-900 leading-none">
                  {vehicle.specs.potencia_cv}{' '}
                  <span className="text-sm font-normal text-gray-400">CV</span>
                </p>
                <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold mt-0.5">Potencia (CV)</p>
              </div>
            )}
          </div>

          {/* CTA */}
          <a
            href={`${WA_BASE}${encodeURIComponent(vehicle.modelo + ' ' + vehicle.marca)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-xl bg-gray-900 text-white font-semibold text-sm text-center
                       flex items-center justify-center gap-2
                       hover:bg-green-600 transition-colors duration-300"
          >
            Consultar por WhatsApp
            <FiArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>

        </div>
      </div>
    </div>
  )
}
