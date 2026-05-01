'use client'

import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'

// export const metadata = {
//   title: 'Contacto | Biotrangen',
//   description: 'Comunícate con nosotros para obtener un presupuesto a medida para tu flota.',
// }

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    empresa: '',
    telefono: '',
    mensaje: ''
  })
  
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log(formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setFormData({
      nombre: '',
      email: '',
      telefono: '',
      empresa: '',
      mensaje: '',
    })
  }

  return (
    <div className="bg-black text-white min-h-screen">
      
      {/* Integrated Hero & Form Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-3/4 h-[800px] bg-accent/10 rounded-full blur-[150px] pointer-events-none -translate-y-1/2 translate-x-1/4" />
        
        <div className="container-xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Hero Text */}
            <div className="pt-10">
              <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6">
                <span className="text-sm font-medium tracking-wider text-gray-300 uppercase">Hablemos de negocios</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
                Impulsa tu <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">flota hoy</span>
              </h1>
              <p className="text-xl text-gray-400 mb-12 font-light max-w-lg leading-relaxed">
                Nuestros asesores corporativos están listos para diseñar un plan de renting que maximice tu eficiencia fiscal y operativa.
              </p>

              {/* Info Cards */}
              <div className="space-y-4">
                <a href="mailto:contacto@biotrangen.com.ar" className="group flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    <FiMail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">Email Corporativo</p>
                    <p className="text-lg font-medium text-white group-hover:text-accent transition-colors">contacto@biotrangen.com.ar</p>
                  </div>
                </a>
                
                <a href="tel:+541112345678" className="group flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    <FiPhone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">Atención Telefónica</p>
                    <p className="text-lg font-medium text-white group-hover:text-accent transition-colors">+54 (XXX) XXXX-XXXX</p>
                  </div>
                </a>
                
                <div className="group flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    <FiMapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">Nuestras Oficinas</p>
                    <p className="text-lg font-medium text-white group-hover:text-accent transition-colors">Calle 52 Nº 1096, Colón, BA</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Form */}
            <div className="bg-zinc-950/80 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl pointer-events-none" />
              
              <h2 className="text-3xl font-bold mb-2">Solicitar Presupuesto</h2>
              <p className="text-gray-400 mb-8">Completa tus datos y nos comunicaremos en menos de 2 horas hábiles.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="nombre" className="text-sm font-medium text-gray-400 pl-1">Nombre completo *</label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                      placeholder="Ej. Juan Pérez"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="empresa" className="text-sm font-medium text-gray-400 pl-1">Empresa *</label>
                    <input
                      type="text"
                      id="empresa"
                      name="empresa"
                      value={formData.empresa}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                      placeholder="Ej. Acme Corp"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-400 pl-1">Email corporativo *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                      placeholder="juan@empresa.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="telefono" className="text-sm font-medium text-gray-400 pl-1">Teléfono</label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                      placeholder="+54 11..."
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="mensaje" className="text-sm font-medium text-gray-400 pl-1">Mensaje / Requerimientos</label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                    placeholder="Contanos qué tipo de flota necesitas..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-black font-bold text-lg py-4 rounded-xl transition-all hover:shadow-[0_0_20px_rgba(var(--accent),0.4)]"
                >
                  <FiSend />
                  Enviar Solicitud
                </button>
                {submitted && (
                 <div className="bg-accent/20 border border-accent/50 p-4 rounded-xl text-accent text-center font-medium">
                   ✓ Tu mensaje ha sido enviado correctamente.
                 </div>
               )}
              </form>
            </div>
            
          </div>
        </div>
      </section>

      {/* Styled Map Placeholder Section */}
      <section className="pb-24 pt-10">
        <div className="container-xl">
          <div className="relative w-full h-[500px] rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 group">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop" 
              alt="Mapa de ubicación" 
              className="w-full h-full object-cover opacity-50 mix-blend-luminosity group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            
            {/* Pulsing Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="relative">
                <div className="w-16 h-16 bg-accent/20 rounded-full animate-ping absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center relative z-10 shadow-[0_0_20px_rgba(var(--accent),0.5)]">
                  <div className="w-3 h-3 bg-black rounded-full"></div>
                </div>
              </div>
              <div className="mt-4 bg-black/80 backdrop-blur-md border border-white/20 px-6 py-3 rounded-2xl shadow-xl text-center">
                <p className="font-bold text-white mb-1">Biotrangen HQ</p>
                <p className="text-sm text-gray-400">Calle 52 Nº 1096, Colón</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
