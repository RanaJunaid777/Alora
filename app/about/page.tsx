"use client"

import React from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { Heart, Sparkles, ShieldCheck, Package, Award, Users, Gift, ArrowRight } from "lucide-react"

export default function AboutPage() {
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
                Our Story & Philosophy
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-6 leading-tight">
                Crafting Moments of <span className="italic font-light text-amber-800">Pure Joy</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg sm:text-xl text-neutral-600 max-w-3xl mx-auto font-normal leading-relaxed">
                At Alora.pk, we believe a great gift is more than just items in a box — it is a heartfelt expression of love, thoughtfulness, and timeless appreciation.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Story Section */}
        <section className="container-custom px-4 sm:px-6 mb-20">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200/80 shadow-lg">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 uppercase tracking-widest mb-3">
                <Gift size={14} />
                The Alora Boutique
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900 mb-6">
                Born From a Passion for Meaningful Connections
              </h2>
              <div className="space-y-4 text-neutral-600 leading-relaxed text-sm sm:text-base">
                <p>
                  Alora started with a simple yet powerful mission: to transform standard gift giving across Pakistan into an extraordinary, customized experience.
                </p>
                <p>
                  From curated chocolates and personalized handwritten calligraphy cards to plush keepsakes and luxury packaging, every element is chosen with care and presented in an artfully designed gift box.
                </p>
                <p>
                  Whether celebrating a milestone birthday, an anniversary, expressing corporate gratitude, or surprising someone special across the miles, we make every unwrapping unforgettable.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-amber-50/70 p-6 rounded-2xl border border-amber-200/60 flex flex-col justify-between">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                  <Heart size={20} />
                </div>
                <div>
                  <h4 className="text-2xl font-bold font-serif text-neutral-900">100%</h4>
                  <p className="text-xs text-neutral-600 font-medium">Handcrafted with Love</p>
                </div>
              </div>

              <div className="bg-amber-50/70 p-6 rounded-2xl border border-amber-200/60 flex flex-col justify-between">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                  <Package size={20} />
                </div>
                <div>
                  <h4 className="text-2xl font-bold font-serif text-neutral-900">5000+</h4>
                  <p className="text-xs text-neutral-600 font-medium">Boxes Delivered</p>
                </div>
              </div>

              <div className="bg-amber-50/70 p-6 rounded-2xl border border-amber-200/60 flex flex-col justify-between">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="text-2xl font-bold font-serif text-neutral-900">Nationwide</h4>
                  <p className="text-xs text-neutral-600 font-medium">Safe Express Shipping</p>
                </div>
              </div>

              <div className="bg-amber-50/70 p-6 rounded-2xl border border-amber-200/60 flex flex-col justify-between">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                  <Award size={20} />
                </div>
                <div>
                  <h4 className="text-2xl font-bold font-serif text-neutral-900">Premium</h4>
                  <p className="text-xs text-neutral-600 font-medium">Curated Quality</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Core Values */}
        <section className="container-custom px-4 sm:px-6 mb-16">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="font-serif text-3xl font-bold text-neutral-900 mb-3">The Pillars of Alora</h3>
              <p className="text-neutral-600 text-sm max-w-xl mx-auto">
                What sets our bespoke gifting experience apart from ordinary stores.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-8 rounded-2xl border border-neutral-200/80 shadow-md">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center mb-5">
                  <Heart size={24} />
                </div>
                <h4 className="text-lg font-bold font-serif text-neutral-900 mb-2">Bespoke Customization</h4>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Every box can be customized with personal photos, custom messages, favorite colors, and chosen treats to reflect your unique bond.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-neutral-200/80 shadow-md">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center mb-5">
                  <Award size={24} />
                </div>
                <h4 className="text-lg font-bold font-serif text-neutral-900 mb-2">Exquisite Craftsmanship</h4>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  We use heavy-gauge luxury boxes, satin ribbons, precision laser ribbons, and top-tier gourmet confections for stunning aesthetics.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-neutral-200/80 shadow-md">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center mb-5">
                  <ShieldCheck size={24} />
                </div>
                <h4 className="text-lg font-bold font-serif text-neutral-900 mb-2">Reliable & Timely</h4>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  We understand dates matter. Our express courier handling guarantees your surprise reaches on time and in pristine shape.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Strip */}
        <section className="container-custom px-4 sm:px-6">
          <div className="max-w-5xl mx-auto bg-gradient-to-r from-[#291e10] to-[#42311b] rounded-3xl p-8 sm:p-12 text-white text-center shadow-xl">
            <h3 className="font-serif text-3xl sm:text-4xl font-bold mb-4">Ready to Create Something Beautiful?</h3>
            <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto mb-8">
              Explore our current catalog or get in touch with our gifting concierge for custom requests.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="/shop"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold rounded-xl text-sm transition shadow-lg"
              >
                Browse Shop <ArrowRight size={16} />
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-sm transition border border-white/20"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
