'use client'

import { useEffect } from 'react'
import { getAnalytics, isSupported } from 'firebase/analytics'
import { getFirebaseApp } from '@/lib/firebase'

/** Inicializa Google Analytics solo en el navegador (Next.js ejecuta layouts en servidor). */
export default function FirebaseAnalytics() {
  useEffect(() => {
    let cancelled = false
    void (async () => {
      if (cancelled) return
      const supported = await isSupported().catch(() => false)
      if (!supported || cancelled) return
      try {
        getAnalytics(getFirebaseApp())
      } catch {
        /* ya inicializado o entorno sin measurementId */
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])
  return null
}
