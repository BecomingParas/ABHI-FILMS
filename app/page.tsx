import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { Marquee } from "@/components/marquee"
import { IntroSection } from "@/components/intro-section"
import { ShowcaseGallery } from "@/components/showcase-gallery"
import { ServicesSection } from "@/components/services-section"
import { Testimonials } from "@/components/testimonials"
import { FaqSection } from "@/components/faq-section"
import { ContactFooter } from "@/components/contact-footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-lime-accent selection:text-black">
      <SiteHeader />
      <HeroSection />
      <Marquee />
      <IntroSection />
      <ShowcaseGallery />
      <ServicesSection />
      <Testimonials />
      <FaqSection />
      <ContactFooter />
    </main>
  )
}
