import PremiumCarScrubHero from '@/components/hero/PremiumCarScrubHero'
import VehicleCarousel from '@/components/fleet/VehicleCarousel'
import BenefitsSection from '@/components/sections/BenefitsSection'
import StatsSection from '@/components/sections/StatsSection'
import PlansSection from '@/components/sections/PlansSection'
import UnveilSection from '@/components/sections/UnveilSection'
import CTASection from '@/components/sections/CTASection'

export default function Home() {
  return (
    <div>
      <PremiumCarScrubHero />
      <VehicleCarousel />
      <BenefitsSection />
      <StatsSection />
      <PlansSection />
      <UnveilSection />
      <CTASection />
    </div>
  )
}
