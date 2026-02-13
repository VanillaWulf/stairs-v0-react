import { HeroSection } from "@/components/home/hero-section"
import { AdvantagesSection } from "@/components/home/advantages-section"
import { StagesSection } from "@/components/home/stages-section"
import { PopularProducts } from "@/components/home/popular-products"
import { CallbackForm } from "@/components/callback-form"

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AdvantagesSection />
      <StagesSection />
      <PopularProducts />
      <CallbackForm />
    </main>
  )
}
