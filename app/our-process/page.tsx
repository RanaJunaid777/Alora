"use client"

import React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { Sparkles, Palette, Scissors, Gift, Truck, CheckCircle2, MessageCircle, ArrowRight } from "lucide-react"

export default function OurProcessPage() {
  const steps = [
    {
      num: "01",
      icon: Palette,
      title: "Design & Concept Selection",
      desc: "Choose from our pre-curated collections or discuss custom color themes, personalized names, photo prints, and preferred treats.",
      highlights: ["Color pallet matching", "Event-based styling", "Custom card calligraphy"],
    },
    {
      num: "02",
      icon: Scissors,
      title: "Handcrafted Assembly",
      desc: "Our artisans meticulously assemble each item, tying hand-knotted satin ribbons and arranging treats with protective velvet linings.",
      highlights: ["Artisanal attention to detail", "Premium confectionery inspection", "Custom name labeling"],
    },
    {
      num: "03",
      icon: Gift,
      title: "Quality Review & Preview",
      desc: "Before sealing, every gift box passes our strict visual quality check to ensure every personalized detail is flawless.",
      highlights: ["Flawless presentation check", "Protective packaging layers", "Sealed with luxury wax or ribbon"],
    },
    {
      num: "04",
      icon: Truck,
      title: "Express Nationwide Dispatch",
      desc: "Securely packed inside sturdy courier-safe outer cartons with bubble wrap and dispatched for fast, guaranteed on-time delivery across Pakistan.",
      highlights: ["Tracking ID generated", "Fragile-care transit", "Express city delivery"],
    },
  ]

  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 flex flex-col selection:bg-amber-200">
      <Header />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-8 pb-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                <Sparkles size={14} className="text-amber-700" />
                Artisanal Craftsmanship
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-6 leading-tight">
                How We Make Every <span className="italic font-light text-amber-800">Box Special</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg sm:text-xl text-neutral-600 max-w-3xl mx-auto font-normal leading-relaxed">
                Step behind the scenes at Alora.pk to see how our artisanal 4-step gifting process turns your sentiments into a memorable presentation.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Process Steps */}
        <section className="container-custom px-4 sm:px-6 mb-20">
          <div className="max-w-5xl mx-auto space-y-8">
            {steps.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.1}>
                <div className="bg-white rounded-3xl p-8 sm:p-10 border border-neutral-200/80 shadow-md hover:shadow-xl transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-2 flex flex-row md:flex-col items-center md:items-start justify-between">
                    <span className="font-serif text-4xl sm:text-5xl font-black text-amber-800/20">
                      {step.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 shadow-sm mt-0 md:mt-2">
                      <step.icon size={22} />
                    </div>
                  </div>

                  <div className="md:col-span-6">
                    <h3 className="font-serif text-2xl font-bold text-neutral-900 mb-2">{step.title}</h3>
                    <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">{step.desc}</p>
                  </div>

                  <div className="md:col-span-4 bg-amber-50/60 rounded-2xl p-4 border border-amber-200/50">
                    <p className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-2">Key Highlights:</p>
                    <ul className="space-y-1.5 text-xs text-neutral-700">
                      {step.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 size={13} className="text-emerald-600 flex-shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Custom inquiry CTA */}
        <section className="container-custom px-4 sm:px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200/80 shadow-xl text-center">
            <h3 className="font-serif text-3xl font-bold text-neutral-900 mb-4">Want a Custom Gift Box Built from Scratch?</h3>
            <p className="text-neutral-600 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              We specialize in tailor-made box sizes, personalized photo albums, chocolate towers, and bespoke keepsakes.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="/custom-requests"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#855C08] hover:bg-[#6e4b06] text-white font-bold rounded-xl text-sm transition shadow-md"
              >
                Build Custom Box <ArrowRight size={16} />
              </a>
              <a
                href="https://wa.me/923045708881?text=Hi%20Alora.pk,%20I%20want%20to%20know%20more%20about%20your%20custom%20process."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold rounded-xl text-sm transition shadow-md"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
