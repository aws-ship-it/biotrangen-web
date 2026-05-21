import ScrollReveal from '@/components/hero/ScrollReveal'
import MagneticButton from '@/components/ui/MagneticButton'
import SplitReveal from '@/components/ui/SplitReveal'
import { FiPhone, FiArrowUpRight } from 'react-icons/fi'

export default function CTASection() {
  return (
    <section className="section-padding bg-primary relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[400px] bg-glow-accent opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-glow-accent opacity-15 pointer-events-none" />
      {/* Top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="container-xl text-center relative z-10">
        <ScrollReveal direction="up">
          <span className="text-accent text-[10px] tracking-[0.5em] uppercase font-light mb-6 block">
            Empezá hoy
          </span>
          <SplitReveal className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl mx-auto">
            ¿Querés saber más de nuestro renting?
          </SplitReveal>
          <p className="text-lg text-white/35 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Nuestros especialistas están listos para ayudarte a encontrar la solución perfecta para tu negocio.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up">
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <MagneticButton>
              <a href="https://wa.me/542475472820" target="_blank" rel="noopener noreferrer">
                <button className="group flex items-center gap-3 px-10 py-4 rounded-xl bg-gradient-to-r from-accent to-accent-500 text-primary-900 font-bold text-base transition-all duration-400 hover:shadow-glow-accent hover:-translate-y-0.5">
                  Escribinos por WhatsApp
                  <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" size={18} />
                </button>
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="https://wa.me/542475472820?text=Hola%2C%20quiero%20consultar%20sobre%20renting%20vehicular"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="group flex items-center gap-3 px-10 py-4 rounded-xl glass text-white/70 hover:text-white font-semibold text-base transition-all duration-400 hover:border-accent/30 hover:-translate-y-0.5">
                  <FiPhone size={18} />
                  2475-47-2820
                </button>
              </a>
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
