'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollRevealProps {
  children: React.ReactNode
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  className?: string
}

export default function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const getInitialState = () => {
      switch (direction) {
        case 'up':
          return { y: 60, opacity: 0 }
        case 'down':
          return { y: -60, opacity: 0 }
        case 'left':
          return { x: 60, opacity: 0 }
        case 'right':
          return { x: -60, opacity: 0 }
        default:
          return { y: 60, opacity: 0 }
      }
    }

    gsap.fromTo(
      ref.current,
      getInitialState(),
      {
        y: direction === 'up' || direction === 'down' ? 0 : undefined,
        x: direction === 'left' || direction === 'right' ? 0 : undefined,
        opacity: 1,
        duration: 0.8,
        delay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [direction, delay])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
