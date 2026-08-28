"use client"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { MarqueeStrip } from "@/components/marquee-strip"
import { FeaturedProducts } from "@/components/featured-products"
import { CollectionStrip } from "@/components/collection-strip"
import { MaterialsSection } from "@/components/materials-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"
import { AmbientBackground } from "@/components/three/ambient-background"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#faf8f5] relative">
      <AmbientBackground />
      <Header />
      <HeroSection />
      <MarqueeStrip />
      <FeaturedProducts />
      <CollectionStrip />
      <MaterialsSection />
      <NewsletterSection />
      <Footer />
    </main>
  )
}

