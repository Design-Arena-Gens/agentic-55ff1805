"use client"

import { motion } from 'framer-motion'
import { Hero } from '@/components/Hero'
import { Navbar } from '@/components/Navbar'
import { MarqueeLogos } from '@/components/MarqueeLogos'
import { FeatureGrid } from '@/components/FeatureGrid'
import { Metrics } from '@/components/Metrics'
import { Pricing } from '@/components/Pricing'
import { Testimonials } from '@/components/Testimonials'
import { CTA } from '@/components/CTA'
import { Footer } from '@/components/Footer'

export default function Page() {
  return (
    <main>
      <div className="absolute inset-0 -z-10 bg-grid bg-[length:24px_24px] opacity-20" />
      <Navbar />
      <Hero />
      <MarqueeLogos />
      <section className="container-max py-16">
        <FeatureGrid />
      </section>
      <section className="container-max py-8">
        <Metrics />
      </section>
      <section className="container-max py-16">
        <Pricing />
      </section>
      <section className="container-max py-16">
        <Testimonials />
      </section>
      <section className="container-max py-16">
        <CTA />
      </section>
      <Footer />
    </main>
  )
}
