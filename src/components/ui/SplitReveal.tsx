'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface SplitRevealProps {
  children: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  stagger?: number
  delay?: number
}

export default function SplitReveal({
  children,
  as: Tag = 'h2',
  className = '',
  stagger = 0.1,
  delay = 0,
}: SplitRevealProps) {
  const containerRef = useRef<HTMLElement>(null)
  const wordSpans = useRef<HTMLSpanElement[]>([])

  useEffect(() => {
    const words = wordSpans.current
    if (!words.length) return

    gsap.set(words, { y: 70, opacity: 0 })

    gsap.to(words, {
      y: 0,
      opacity: 1,
      duration: 0.75,
      stagger,
      ease: 'power3.out',
      delay,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 82%',
        once: true,
      },
    })
  }, [stagger, delay])

  const words = children.split(' ')

  return (
    // @ts-ignore
    <Tag ref={containerRef} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom mr-[0.25em]"
        >
          <span
            ref={(el) => { if (el) wordSpans.current[i] = el }}
            className="inline-block"
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  )
}
