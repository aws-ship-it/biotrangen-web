'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const wheelRef = useRef<HTMLDivElement>(null)
  const prevX = useRef<number | null>(null)
  const totalRotation = useRef(0)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    document.body.style.cursor = 'none'
    gsap.set(wheelRef.current, { opacity: 0 })

    const move = ({ clientX: x, clientY: y }: MouseEvent) => {
      if (prevX.current !== null) {
        const dx = x - prevX.current
        totalRotation.current += dx * 0.9
      }
      prevX.current = x

      gsap.to(wheelRef.current, {
        x,
        y,
        rotation: totalRotation.current,
        opacity: 0.92,
        duration: 0.45,
        ease: 'power3.out',
      })
    }

    const grow = () => gsap.to(wheelRef.current, { scale: 1.35, duration: 0.25, ease: 'power2.out' })
    const shrink = () => gsap.to(wheelRef.current, { scale: 1, duration: 0.25, ease: 'power2.out' })

    window.addEventListener('mousemove', move)

    const interactables = document.querySelectorAll('a, button')
    interactables.forEach((el) => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    return () => {
      document.body.style.cursor = ''
      window.removeEventListener('mousemove', move)
      interactables.forEach((el) => {
        el.removeEventListener('mouseenter', grow)
        el.removeEventListener('mouseleave', shrink)
      })
    }
  }, [])

  return (
    <div
      ref={wheelRef}
      className="fixed z-[99998] pointer-events-none top-0 left-0"
      style={{ transform: 'translate(-50%, -50%)' }}
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer ring */}
        <circle cx="16" cy="16" r="13.5" stroke="#E8A020" strokeWidth="2.2" />

        {/* Spoke — 12 o'clock */}
        <line x1="16" y1="2.5" x2="16" y2="11" stroke="#E8A020" strokeWidth="2" strokeLinecap="round" />
        {/* Spoke — bottom-right */}
        <line x1="28.1" y1="23" x2="20.3" y2="18.5" stroke="#E8A020" strokeWidth="2" strokeLinecap="round" />
        {/* Spoke — bottom-left */}
        <line x1="3.9" y1="23" x2="11.7" y2="18.5" stroke="#E8A020" strokeWidth="2" strokeLinecap="round" />

        {/* Inner hub ring */}
        <circle cx="16" cy="16" r="5" stroke="#E8A020" strokeWidth="1.5" />
        {/* Center dot */}
        <circle cx="16" cy="16" r="2" fill="#E8A020" />
      </svg>
    </div>
  )
}
