"use client"

import React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { ShieldCheck, RotateCcw, CheckCircle2, AlertCircle, MessageCircle, Phone } from "lucide-react"

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 flex flex-col selection:bg-amber-200">
      <Header />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-8 pb-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                <RotateCcw size={14} className="text-amber-700" />
                Customer Satisfaction Guarantee
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-6 leading-tight">
                Refund & Return <span className="italic font-light text-amber-800">Policy</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg sm:text-xl text-neutral-600 max-w-3xl mx-auto font-normal leading-relaxed">
                Your happiness and the joy of your recipient are our absolute top priorities. Here is how our replacement and refund policy works.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Policy Content */}
        <section className="container-custom px-4 sm:px-6 mb-20">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200/80 shadow-lg space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-3 text-amber-800">
                <ShieldCheck size={24} />
                <h3 className="font-serif text-2xl font-bold text-neutral-900">Damage in Transit Guarantee</h3>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                If your gift box or any item inside arrives damaged during transit, please photograph or record a quick unboxing video and notify us via WhatsApp (0304 5708881) or email (mahrajput22@gmail.com) within 24 hours of delivery. We will immediately arrange a <strong>free replacement or refund</strong>.
              </p>
            </div>

            <div className="border-t border-neutral-100 pt-6">
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-3">Customized & Personalized Items</h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Because customized boxes are tailored with personal names, bespoke photographs, and handwritten letters, custom items cannot be returned for change of mind once assembly has begun. However, if any customization error occurs on our end, we will remake and resend the item at zero additional charge.
              </p>
            </div>

            <div className="border-t border-neutral-100 pt-6">
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-3">Order Cancellations</h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                You may cancel standard, non-customized orders within 4 hours of placing them before they are packed and dispatched. For personalized boxes, cancellations must be requested before custom printing begins.
              </p>
            </div>

            <div className="border-t border-neutral-100 pt-6">
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-3">How Refunds are Processed</h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Approved refunds are transferred directly to your Bank Account, JazzCash, or EasyPaisa within 2 to 3 business days.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Support for Returns */}
        <section className="container-custom px-4 sm:px-6">
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-[#22180d] to-[#3a2915] rounded-3xl p-8 sm:p-10 text-white text-center shadow-xl">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-3">Need Help with an Order?</h3>
            <p className="text-neutral-300 text-sm max-w-md mx-auto mb-6">
              Our team is ready to resolve any issue promptly with utmost care.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="https://wa.me/923045708881?text=Hi%20Alora.pk,%20I%20have%20an%20inquiry%20regarding%20returns/refunds."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold rounded-xl text-xs sm:text-sm transition shadow-md"
              >
                <MessageCircle size={16} /> Contact on WhatsApp
              </a>
              <a
                href="mailto:mahrajput22@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl text-xs sm:text-sm transition border border-white/20"
              >
                Email Support
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
