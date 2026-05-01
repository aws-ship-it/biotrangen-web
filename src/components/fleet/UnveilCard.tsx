'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FiArrowRight } from 'react-icons/fi'

export default function UnveilCard() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden hover:border-accent/20 transition-all duration-500 hover:-translate-y-1 h-full flex flex-col">
      {/* Image area */}
      <div className="relative h-52 overflow-hidden bg-gradient-to-br from-accent/5 to-primary-800/50 flex items-center justify-center group">
        <Image
          src="/vehicles/unveil.jpeg"
          alt="Consultá por tu auto ideal"
          fill
          className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
          sizes="(max-width: 768px) 100vw, 320px"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-heading text-lg font-bold text-white mb-3">
          ¿Tu auto ideal?
        </h3>
        <p className="text-white/30 text-sm font-light leading-relaxed mb-6">
          No encontrás lo que buscás? Consultanos por el vehículo que necesitás.
        </p>

        {/* Consultar badge */}
        <div className="mb-6 p-4 rounded-xl bg-accent/8 border border-accent/10 hover:bg-accent/12 transition-colors duration-300">
          <p className="text-accent font-heading font-bold">Consultá aquí</p>
        </div>

        {/* CTA */}
        <Link href="/contacto" className="mt-auto">
          <button className="w-full py-3 rounded-xl glass text-white/60 hover:text-accent hover:border-accent/20 transition-all duration-300 flex items-center justify-center gap-2 text-sm font-semibold group">
            Solicitar cotización
            <FiArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </Link>
      </div>
    </div>
  )
}
