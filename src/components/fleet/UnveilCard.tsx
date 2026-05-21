'use client'

import Image from 'next/image'
import { FiPhone } from 'react-icons/fi'

export default function UnveilCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 h-full flex flex-col pt-4">
      {/* Image area */}
      <div className="relative h-48 sm:h-56 bg-transparent flex items-center justify-center group">
        <Image
          src="/images/fleet/unveil.png"
          alt="Consultá por tu auto ideal"
          fill
          className="object-contain mix-blend-multiply scale-[1.1] sm:scale-[1.2] -translate-y-2 opacity-80 group-hover:opacity-100 group-hover:scale-[1.25] group-hover:-translate-y-4 transition-all duration-700"
          sizes="(max-width: 768px) 100vw, 380px"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col bg-white">
        <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
          ¿Tu auto ideal?
        </h3>
        <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
          No encontrás lo que buscás? Consultanos por el vehículo que necesitás.
        </p>

        {/* Consultar badge */}
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors duration-300">
          <p className="text-emerald-700 font-heading font-bold">Consultá aquí</p>
        </div>

        {/* CTA */}
        <a
          href="https://wa.me/542475472820?text=Hola%2C%20quiero%20consultar%20sobre%20un%20veh%C3%ADculo%20de%20renting"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto"
        >
          <button className="w-full py-3.5 rounded-xl bg-gray-900 text-white hover:bg-green-600 transition-all duration-300 flex items-center justify-center gap-2 text-sm font-semibold">
            Consultar por WhatsApp
          </button>
        </a>
      </div>
    </div>
  )
}
