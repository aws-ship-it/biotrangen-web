import Link from 'next/link'
import Image from 'next/image'
import { FiPhone, FiMail, FiMapPin, FiLinkedin, FiInstagram, FiFacebook } from 'react-icons/fi'

export default function Footer() {
  const linkClass = 'text-white/30 hover:text-accent transition-colors duration-300 text-sm'

  return (
    <footer className="bg-primary-900 text-white pt-20 pb-10 relative">
      {/* Top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container-xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <Image
              src="/logo.png"
              alt="Biotrangen"
              width={180}
              height={65}
              className="object-contain brightness-0 invert opacity-80 mb-5"
            />
            <p className="text-white/25 text-sm font-light leading-relaxed">
              Soluciones de renting vehicular corporativo y personal para empresas e individuos en Argentina.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm font-bold text-white/60 uppercase tracking-[0.15em] mb-6">
              Enlaces rápidos
            </h4>
            <ul className="space-y-3">
              <li><Link href="/" className={linkClass}>Inicio</Link></li>
              <li><Link href="/vehiculos" className={linkClass}>Vehículos</Link></li>
              <li><Link href="/planes" className={linkClass}>Planes</Link></li>
              <li><Link href="/blog" className={linkClass}>Blog</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-heading text-sm font-bold text-white/60 uppercase tracking-[0.15em] mb-6">
              Legal
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className={linkClass}>Términos y condiciones</a></li>
              <li><a href="#" className={linkClass}>Política de privacidad</a></li>
              <li><span className="text-white/20 text-sm">CUIT: 30-71216370-0</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm font-bold text-white/60 uppercase tracking-[0.15em] mb-6">
              Contacto
            </h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3 text-white/30">
                <FiMapPin size={16} className="text-accent/60 flex-shrink-0" />
                <span>Calle 52 Nº 1096, Colón, Bs. As.</span>
              </div>
              <div className="flex items-center gap-3 text-white/30">
                <FiPhone size={16} className="text-accent/60 flex-shrink-0" />
                <span>+54 (XXX) XXXX-XXXX</span>
              </div>
              <div className="flex items-center gap-3 text-white/30">
                <FiMail size={16} className="text-accent/60 flex-shrink-0" />
                <span>contacto@biotrangen.com.ar</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/20 text-xs font-light">
              © 2026 Biotrangen S.A. Todos los derechos reservados.
            </p>
            <div className="flex gap-5">
              <a href="#" className="text-white/20 hover:text-accent transition-colors duration-300">
                <FiFacebook size={18} />
              </a>
              <a href="#" className="text-white/20 hover:text-accent transition-colors duration-300">
                <FiInstagram size={18} />
              </a>
              <a href="#" className="text-white/20 hover:text-accent transition-colors duration-300">
                <FiLinkedin size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
