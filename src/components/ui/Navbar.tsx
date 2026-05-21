'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'
import { FiMenu, FiX } from 'react-icons/fi'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const max = document.body.scrollHeight - window.innerHeight
      const progress = max > 0 ? y / max : 0

      setScrolled(y > 80)
      gsap.set(progressRef.current, { scaleX: progress, transformOrigin: 'left' })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    gsap.to(navRef.current, {
      backgroundColor: scrolled ? 'rgba(10, 15, 28, 0.85)' : 'rgba(0,0,0,0)',
      backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'blur(0px)',
      borderBottomColor: scrolled ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0)',
      duration: 0.5,
      ease: 'power2.out',
    })
  }, [scrolled])

  const linkClass = 'text-white/70 hover:text-accent transition-colors duration-300 font-medium text-[13px] tracking-[0.04em] uppercase'

  return (
    <nav ref={navRef} className="fixed w-full top-0 z-50 border-b border-transparent">
      {/* Gold progress bar */}
      <div
        ref={progressRef}
        className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-accent/80 via-accent to-accent/80 origin-left"
        style={{ transform: 'scaleX(0)' }}
      />

      <div className="container-xl flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          <Image
            src="/logo.png"
            alt="Biotrangen"
            width={263}
            height={112}
            className="h-20 w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity duration-300"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          <Link href="/#vehiculos" className={linkClass}>Vehículos</Link>
          <Link href="/planes" className={linkClass}>Planes</Link>
          <a
            href="https://wa.me/542475472820?text=Hola%2C%20quiero%20consultar%20sobre%20renting%20vehicular"
            className="px-6 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-400 bg-gradient-to-r from-accent to-accent-500 text-primary-900 hover:shadow-glow-accent hover:-translate-y-0.5"
          >
            Consultanos por WhatsApp
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white/80 hover:text-accent transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden glass-nav border-t border-white/5">
          <div className="container-xl py-6 flex flex-col gap-5">
            {['/#vehiculos', '/planes'].map((href, i) => (
              <Link
                key={i}
                href={href}
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                {['Vehículos', 'Planes'][i]}
              </Link>
            ))}
            <a
              href="https://wa.me/542475472820?text=Hola%2C%20quiero%20consultar%20sobre%20renting%20vehicular"
              className="btn-primary block text-center w-full"
              onClick={() => setIsOpen(false)}
            >
              Consultanos por WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
