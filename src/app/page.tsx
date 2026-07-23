import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { FeaturedVenues } from "@/components/featured-venues"
import { Categories } from "@/components/categories"
import { HowItWorks } from "@/components/how-it-works"
import { FreeToUse } from "@/components/free-to-use"
import { HostSection } from "@/components/host-section"
import { TrustSection } from "@/components/trust-section"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <Hero />

      <section id="browse">
        <FeaturedVenues />
        <Categories />
      </section>

      <section id="how-it-works">
        <HowItWorks />
      </section>

      <section id="why-venlo">
        <FreeToUse />
        <TrustSection />
        <Testimonials />
      </section>

      <section id="list">
        <HostSection />
      </section>

      <Footer />
    </main>
  )
}