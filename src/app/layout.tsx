import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import '@/styles/globals.css'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import LoadingScreen from '@/components/ui/LoadingScreen'
import LenisProvider from '@/components/ui/LenisProvider'
import FirebaseAnalytics from '@/components/firebase/FirebaseAnalytics'
import CustomCursor from '@/components/ui/CustomCursor'
import PageTransition from '@/components/ui/PageTransition'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Biotrangen | Renting Vehicular Premium',
  description: 'Soluciones de renting vehicular corporativo y personal. Flota premium de alta, media, baja gama y utilitarios. Planes desde 1 a 6 años con mantenimiento y seguro incluido.',
  keywords: 'renting, autos, vehículos, corporativo, alquiler, transporte, premium, flota',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-body bg-primary text-text antialiased">
        <FirebaseAnalytics />
        <LenisProvider />
        <CustomCursor />
        <PageTransition />
        <LoadingScreen />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
