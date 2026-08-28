"use client"

import React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { FileText } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 flex flex-col selection:bg-amber-200">
      <Header />

      <main className="flex-1 pt-28 pb-20">
        <section className="relative pt-8 pb-12 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                <FileText size={14} className="text-amber-700" />
                Legal Agreements
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 mb-4">
                Terms of <span className="italic font-light text-amber-800">Service</span>
              </h1>
            </Reveal>
            <p className="text-neutral-500 text-xs">Last updated: August 2026</p>
          </div>
        </section>

        <section className="container-custom px-4 sm:px-6 mb-16">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200/80 shadow-md space-y-6 text-sm text-neutral-700 leading-relaxed">
            <div>
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">1. Agreement to Terms</h3>
              <p>
                By placing an order on Alora.pk or interacting with our custom gifting concierge, you agree to be bound by these Terms of Service.
              </p>
            </div>

            <div className="border-t border-neutral-100 pt-6">
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">2. Accuracy of Order Information</h3>
              <p>
                Customers are responsible for providing correct recipient addresses, active phone numbers, and accurate spellings for custom text and names.
              </p>
            </div>

            <div className="border-t border-neutral-100 pt-6">
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">3. Delivery & Courier Terms</h3>
              <p>
                Deliveries across Pakistan are conducted through verified third-party express logistics partners. Estimated timelines are provided in good faith.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
