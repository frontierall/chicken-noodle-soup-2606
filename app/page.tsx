import { Hero } from "@/components/hero"
import { WhyUs } from "@/components/why-us"
import { MenuPreview } from "@/components/menu-preview"
import { Reservation } from "@/components/reservation"
import { Location } from "@/components/location"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <WhyUs />
      <MenuPreview />
      <Reservation />
      <Location />
      <Footer />
    </main>
  )
}
