'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { SAMPLE_VEHICLES, RENTAL_PLANS } from '@/lib/fleet-data'
import { FiArrowLeft, FiCheck, FiChevronRight, FiChevronLeft } from 'react-icons/fi'

interface PageProps {
  params: {
    slug: string
  }
}

export default function VehicleDetailPage({ params }: PageProps) {
  const vehicle = SAMPLE_VEHICLES.find((v) => v.id === params.slug)
  const [selectedDuration, setSelectedDuration] = useState(3)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!vehicle) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-primary text-text noise">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-accent mb-4 glow-text">Vehículo no encontrado</h1>
          <Link href="/vehiculos">
            <button className="btn-primary">Volver al catálogo</button>
          </Link>
        </div>
      </div>
    )
  }

  const galleryImages = vehicle.galeria || (vehicle.imagen ? [vehicle.imagen] : [])
  const hasGallery = galleryImages.length > 0

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <div className="pt-24 pb-20 min-h-screen bg-primary text-text noise">
      <div className="container-xl">
        
        {/* Breadcrumb & Header */}
        <div className="mb-8 fade-in-up">
          <Link href="/vehiculos" className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors mb-6">
            <FiArrowLeft size={20} />
            Volver a la flota
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-2 tracking-tight">
                {vehicle.modelo} <span className="text-accent font-normal">{vehicle.marca}</span>
              </h1>
              <p className="text-xl text-text-muted">
                Año {vehicle.fabricacion_anio} • {vehicle.tipo}
              </p>
            </div>
            {vehicle.precio_mes && (
              <div className="text-right">
                <p className="text-sm text-text-muted mb-1 uppercase tracking-widest">Desde</p>
                <p className="text-4xl font-bold text-white">
                  ${vehicle.precio_mes.toLocaleString()}<span className="text-xl text-text-muted font-normal">/mes</span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Gallery Section */}
          <div className="lg:col-span-2 space-y-4 fade-in-up" style={{ animationDelay: '0.1s' }}>
            {hasGallery ? (
              <div className="relative glass-card rounded-2xl overflow-hidden bg-white/5 h-[400px] md:h-[500px] flex items-center justify-center group shadow-2xl">
                {/* Main Image */}
                <div className="relative w-full h-full p-4 md:p-8 flex items-center justify-center">
                  <Image
                    src={galleryImages[currentImageIndex]}
                    alt={`${vehicle.marca} ${vehicle.modelo} view ${currentImageIndex + 1}`}
                    fill
                    className="object-contain scale-110 md:scale-[1.2] transition-transform duration-500"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    priority
                  />
                </div>

                {/* Navigation Arrows */}
                {galleryImages.length > 1 && (
                  <>
                    <button 
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 hover:bg-primary/30 text-primary transition-all backdrop-blur-md opacity-0 group-hover:opacity-100"
                      aria-label="Previous image"
                    >
                      <FiChevronLeft size={24} />
                    </button>
                    <button 
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 hover:bg-primary/30 text-primary transition-all backdrop-blur-md opacity-0 group-hover:opacity-100"
                      aria-label="Next image"
                    >
                      <FiChevronRight size={24} />
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div className="glass-card rounded-2xl h-[400px] md:h-[500px] flex items-center justify-center">
                <p className="text-text-muted text-lg">Imagen no disponible</p>
              </div>
            )}

            {/* Thumbnails */}
            {galleryImages.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 transition-all duration-300 bg-white/5 border ${
                      currentImageIndex === idx 
                        ? 'border-accent ring-1 ring-accent scale-105' 
                        : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30 cursor-pointer'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      className="object-contain p-2"
                      sizes="96px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6 fade-in-up" style={{ animationDelay: '0.2s' }}>
            
            {/* Specs Card */}
            <div className="glass-card p-6 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
              
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
                Ficha Técnica
              </h3>
              
              <div className="space-y-4">
                {vehicle.specs?.motor && (
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-text-muted">Motor</span>
                    <span className="font-semibold text-white">{vehicle.specs.motor}</span>
                  </div>
                )}
                {vehicle.specs?.potencia_cv && (
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-text-muted">Potencia</span>
                    <span className="font-semibold text-white">{vehicle.specs.potencia_cv} CV</span>
                  </div>
                )}
                {vehicle.specs?.torque_nm && (
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-text-muted">Torque</span>
                    <span className="font-semibold text-white">{vehicle.specs.torque_nm} Nm</span>
                  </div>
                )}
                {vehicle.specs?.combustible && (
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-text-muted">Combustible</span>
                    <span className="font-semibold text-white">{vehicle.specs.combustible}</span>
                  </div>
                )}
                {vehicle.specs?.transmision && (
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-text-muted">Transmisión</span>
                    <span className="font-semibold text-white">{vehicle.specs.transmision}</span>
                  </div>
                )}
                {vehicle.specs?.traccion && (
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-text-muted">Tracción</span>
                    <span className="font-semibold text-white">{vehicle.specs.traccion}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Plan Selector */}
            <div className="glass-card p-6 md:p-8">
              <h3 className="text-xl font-bold text-white mb-6">Plazo de Contrato</h3>
              <div className="grid grid-cols-3 gap-3 mb-8">
                {RENTAL_PLANS.map((plan) => (
                  <button
                    key={plan.duration}
                    onClick={() => setSelectedDuration(plan.duration)}
                    className={`py-3 px-2 rounded-xl text-sm font-semibold transition-all duration-300 border ${
                      selectedDuration === plan.duration
                        ? 'bg-accent/20 border-accent text-accent glow-accent'
                        : 'bg-white/5 border-white/10 text-text-muted hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {plan.duration} Meses
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                <a
                  href={`https://wa.me/542475472820?text=Hola%2C%20quiero%20consultar%20sobre%20renting%20de%20un%20veh%C3%ADculo`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full btn-primary glow-accent text-lg text-center"
                >
                  Consultar por WhatsApp
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Features / Benefits */}
        <div className="mt-16 fade-in-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-3xl font-bold text-white mb-8">
            Beneficios del plan <span className="text-accent">{RENTAL_PLANS.find((p) => p.duration === selectedDuration)?.name}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {RENTAL_PLANS.find((p) => p.duration === selectedDuration)?.features.map(
              (feature, idx) => (
                <div key={idx} className="glass-card p-5 flex items-start gap-4 hover:-translate-y-1 transition-transform">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <FiCheck className="text-accent" size={20} />
                  </div>
                  <span className="text-text font-medium mt-2 leading-relaxed">{feature}</span>
                </div>
              )
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
