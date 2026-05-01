'use client'

import { useState } from 'react'
import PlansSection from '@/components/sections/PlansSection'
import { FiCheckCircle, FiTrendingDown, FiRefreshCw, FiChevronDown, FiArrowRight } from 'react-icons/fi'

// export const metadata = {
//   title: 'Planes de Renting | Biotrangen',
//   description: 'Descubre nuestros planes de renting flexible de 1 a 6 años.',
// }

const FAQS = [
  {
    question: '¿Cuál es la edad mínima para rentar?',
    answer: 'Debes tener 21 años como mínimo y una licencia de conducir válida y vigente en el territorio nacional.'
  },
  {
    question: '¿Qué documentación necesito presentar?',
    answer: 'Para individuos: DNI, comprobante de domicilio y licencia de conducir vigente. Para corporativos: CUIT, estatuto, poderes y documentación financiera.'
  },
  {
    question: '¿El mantenimiento está incluido en la cuota?',
    answer: 'Absolutamente. Todos nuestros planes de renting incluyen mantenimientos preventivos y correctivos, cambio de neumáticos y seguro a todo riesgo sin franquicia.'
  },
  {
    question: '¿Puedo cambiar de vehículo durante mi contrato?',
    answer: 'Sí, dependiendo del plan seleccionado, puedes solicitar un "upgrade" o cambio de categoría ajustando la cuota correspondiente a partir del segundo año.'
  },
  {
    question: '¿Hay costo por cancelación anticipada?',
    answer: 'Sí, las cancelaciones anticipadas conllevan una penalidad que se calcula en base a los meses restantes del contrato. Te brindamos flexibilidad para renegociar si tus necesidades cambian.'
  }
]

export default function PlanesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Premium Hero */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Abstract Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        
        <div className="container-xl relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6">
            <span className="text-sm font-medium tracking-wider text-gray-300 uppercase">Movilidad Inteligente</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Planes diseñados para<br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary"> tu ambición</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-light">
            Soluciones de renting vehicular que se adaptan al tamaño de tu sueño, sin la carga de la propiedad.
          </p>
        </div>
      </section>

      {/* Storytelling / Benefits */}
      <section className="py-24 bg-zinc-950 border-y border-white/5">
        <div className="container-xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Por qué el Renting es el futuro?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Libera capital, olvídate de la depreciación y enfócate en lo que realmente importa.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 bg-accent/20 text-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FiCheckCircle size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Cero Mantenimiento</h3>
              <p className="text-gray-400 leading-relaxed">
                Olvídate de talleres y repuestos. Cubrimos seguros, patentes, service oficial y neumáticos. Tu única preocupación será conducir.
              </p>
            </div>
            
            <div className="group bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 bg-primary/20 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FiTrendingDown size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Eficiencia Fiscal</h3>
              <p className="text-gray-400 leading-relaxed">
                Para empresas, la cuota mensual de renting es 100% deducible de impuestos. Transforma un pasivo que se deprecia en un gasto operativo puro.
              </p>
            </div>
            
            <div className="group bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FiRefreshCw size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Renovación Constante</h3>
              <p className="text-gray-400 leading-relaxed">
                Cada 3 o 4 años, estrena un vehículo nuevo con la última tecnología en seguridad y confort. Nunca te quedarás en el pasado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Module - Wrapped with styling */}
      <div className="bg-black py-12">
        <PlansSection />
      </div>

      {/* Modern FAQ */}
      <section className="py-32 bg-zinc-950 relative overflow-hidden">
        <div className="container-xl max-w-4xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Preguntas Frecuentes</h2>
            <p className="text-gray-400">Resolvemos tus dudas para que des el paso con confianza.</p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div 
                key={idx} 
                className={`border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === idx ? 'bg-white/10' : 'bg-white/5 hover:bg-white/[0.07]'}`}
              >
                <button
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <span className="font-semibold text-lg pr-8">{faq.question}</span>
                  <FiChevronDown 
                    className={`flex-shrink-0 text-accent transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`} 
                    size={24} 
                  />
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === idx ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-gray-400 leading-relaxed border-t border-white/10 pt-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium CTA */}
      <section className="py-24 relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2666&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/50"></div>
        
        <div className="container-xl relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">¿Listo para evolucionar?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Contacta a uno de nuestros asesores corporativos para diseñar un plan a la medida de tu flota.
          </p>
          <a href="/contacto" className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent/90 text-black font-bold rounded-full transition-transform hover:scale-105">
            Cotizar a medida
            <FiArrowRight size={20} />
          </a>
        </div>
      </section>
    </div>
  )
}
