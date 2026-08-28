"use client"

import React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { Cookie } from "lucide-react"

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 flex flex-col selection:bg-amber-200">
      <Header />

      <main className="flex-1 pt-28 pb-20">
        <section className="relative pt-8 pb-12 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                <Cookie size={14} className="text-amber-700" />
                Browser Storage Policy
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 mb-4">
                Cookie <span className="italic font-light text-amber-800">Policy</span>
              </h1>
            </Reveal>
            <p className="text-neutral-500 text-xs">Last updated: August 2026</p>
          </div>
        </section>

        <section className="container-custom px-4 sm:px-6 mb-16">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200/80 shadow-md space-y-6 text-sm text-neutral-700 leading-relaxed">
            <div>
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">How We Use Cookies</h3>
              <p>
                Alora.pk uses essential cookies and local storage exclusively to save your cart items, authentication session, and user preferences so you can enjoy a seamless shopping experience.
              </p>
            </div>
            <div className="border-t border-neutral-100 pt-6">
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">Managing Preferences</h3>
              <p>
                You can configure or clear your browser cookies at any time via your browser settings.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
