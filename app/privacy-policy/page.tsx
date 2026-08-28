"use client"

import React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { ShieldCheck, Lock } from "lucide-react"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 flex flex-col selection:bg-amber-200">
      <Header />

      <main className="flex-1 pt-28 pb-20">
        <section className="relative pt-8 pb-12 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                <Lock size={14} className="text-amber-700" />
                Data Protection & Privacy
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 mb-4">
                Privacy <span className="italic font-light text-amber-800">Policy</span>
              </h1>
            </Reveal>
            <p className="text-neutral-500 text-xs">Last updated: August 2026</p>
          </div>
        </section>

        <section className="container-custom px-4 sm:px-6 mb-16">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200/80 shadow-md space-y-6 text-sm text-neutral-700 leading-relaxed">
            <div>
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">1. Information We Collect</h3>
              <p>
                When you place an order or inquire on Alora.pk, we collect information such as your name, delivery address, contact phone/WhatsApp number, and email address exclusively to fulfill your gift orders and communicate delivery updates.
              </p>
            </div>

            <div className="border-t border-neutral-100 pt-6">
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">2. Confidentiality of Custom Gift Content</h3>
              <p>
                All personal photographs, messages, love letters, and customized names provided for gift boxes are treated with strict confidentiality and never shared, sold, or used publicly without explicit customer consent.
              </p>
            </div>

            <div className="border-t border-neutral-100 pt-6">
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">3. Payment Security</h3>
              <p>
                We do not store credit card or banking credentials on our servers. Online transfers and mobile payments are processed directly through secure Pakistani banking channels (Meezan, JazzCash, EasyPaisa).
              </p>
            </div>

            <div className="border-t border-neutral-100 pt-6">
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">4. Contacting Us</h3>
              <p>
                For questions regarding privacy, email us at <a href="mailto:mahrajput22@gmail.com" className="text-amber-800 font-medium">mahrajput22@gmail.com</a> or call 0304 5708881.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
