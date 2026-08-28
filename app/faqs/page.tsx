"use client"

import React, { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { ChevronDown, Sparkles, HelpCircle, Search, MessageCircle, Phone } from "lucide-react"

export default function FaqsPage() {
  const [activeIdx, setActiveIdx] = useState<number | null>(0)
  const [searchQuery, setSearchQuery] = useState("")

  const faqData = [
    {
      category: "Ordering & Customization",
      items: [
        {
          q: "How can I customize my gift box?",
          a: "You can customize your box by choosing products directly on our website or contacting our concierge via WhatsApp (0304 5708881). You can select theme colors, add personal photographs, custom message cards, perfumes, chocolates, plush toys, and custom name engravings.",
        },
        {
          q: "How early should I place an order for a birthday or anniversary?",
          a: "We recommend placing your order at least 2 to 4 business days before your intended event for nationwide delivery. For urgent/same-city rush deliveries, please message us on WhatsApp and we will do our best to accommodate.",
        },
        {
          q: "Can I include personal photographs and handwritten notes?",
          a: "Yes! Every Alora gift box comes with a complimentary personalized card. When placing an order, you can enter your custom text or send high-resolution photos directly to our WhatsApp team.",
        },
      ],
    },
    {
      category: "Shipping & Nationwide Delivery",
      items: [
        {
          q: "Do you deliver all across Pakistan?",
          a: "Yes, we deliver to all major cities and towns across Pakistan (Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, and 200+ other cities) via trusted express couriers.",
        },
        {
          q: "How long does shipping take?",
          a: "Standard shipping takes 2 to 4 business days depending on your city. We will provide a real-time courier tracking ID as soon as your box is dispatched.",
        },
        {
          q: "How is the gift box packed to prevent damage during transit?",
          a: "Every gift box is cushioned with premium bubble wrapping and enclosed in a heavy-duty, corrugated outer shipping carton with 'Fragile - Handle with Care' seals to ensure it reaches its destination in pristine condition.",
        },
      ],
    },
    {
      category: "Payments & Inquiries",
      items: [
        {
          q: "What payment methods do you accept?",
          a: "We accept Cash on Delivery (COD), Online Bank Transfers (Meezan, HBL, UBL, etc.), and JazzCash / EasyPaisa.",
        },
        {
          q: "Can I place an order from abroad for delivery in Pakistan?",
          a: "Absolutely! Many overseas Pakistanis in the UK, USA, UAE, Canada, and Australia order through Alora.pk to surprise their families and friends in Pakistan. You can pay via online bank transfer or Remitly / Wise.",
        },
        {
          q: "What if I need help with an order right now?",
          a: "Our customer care team is available 7 days a week on WhatsApp at 0304 5708881 or via email at mahrajput22@gmail.com.",
        },
      ],
    },
  ]

  const toggle = (globalIdx: number) => {
    setActiveIdx(activeIdx === globalIdx ? null : globalIdx)
  }

  let counter = -1

  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 flex flex-col selection:bg-amber-200">
      <Header />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-8 pb-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                <HelpCircle size={14} className="text-amber-700" />
                Frequently Asked Questions
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-6 leading-tight">
                How Can We <span className="italic font-light text-amber-800">Help You?</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg sm:text-xl text-neutral-600 max-w-3xl mx-auto font-normal leading-relaxed mb-8">
                Find clear answers to common questions regarding customization, nationwide delivery, and payments.
              </p>
            </Reveal>

            {/* Search Input */}
            <div className="max-w-xl mx-auto relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search FAQs (e.g. delivery, payments, custom photos)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-white rounded-2xl border border-neutral-200 shadow-md text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30"
              />
            </div>
          </div>
        </section>

        {/* FAQs Accordion */}
        <section className="container-custom px-4 sm:px-6 mb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            {faqData.map((cat, catIdx) => {
              const matchingItems = cat.items.filter(
                (item) =>
                  !searchQuery ||
                  item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  item.a.toLowerCase().includes(searchQuery.toLowerCase())
              )

              if (matchingItems.length === 0) return null

              return (
                <div key={cat.category} className="space-y-4">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 border-b border-amber-200 pb-2">
                    {cat.category}
                  </h3>

                  <div className="space-y-3">
                    {matchingItems.map((item) => {
                      counter++
                      const currentIdx = counter
                      const isOpen = activeIdx === currentIdx

                      return (
                        <div
                          key={item.q}
                          className="bg-white rounded-2xl border border-neutral-200/80 shadow-sm overflow-hidden transition-all duration-200"
                        >
                          <button
                            onClick={() => toggle(currentIdx)}
                            className="w-full px-6 py-4 sm:py-5 flex items-center justify-between text-left gap-4 font-medium text-neutral-900 hover:text-amber-800 transition"
                          >
                            <span className="font-semibold text-sm sm:text-base">{item.q}</span>
                            <ChevronDown
                              size={18}
                              className={`transform transition-transform duration-300 text-amber-700 flex-shrink-0 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {isOpen && (
                            <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 bg-neutral-50/50">
                              {item.a}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Still Have Questions CTA */}
        <section className="container-custom px-4 sm:px-6">
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-[#22180d] to-[#3a2915] rounded-3xl p-8 sm:p-10 text-white text-center shadow-xl">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-3">Still have a question?</h3>
            <p className="text-neutral-300 text-sm max-w-md mx-auto mb-6">
              Our concierge team is available 7 days a week to answer custom questions or prepare a bespoke order for you.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="https://wa.me/923045708881?text=Hi%20Alora.pk,%20I%20have%20a%20question%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold rounded-xl text-xs sm:text-sm transition shadow-md"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
              <a
                href="tel:03045708881"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl text-xs sm:text-sm transition border border-white/20"
              >
                <Phone size={14} /> Call 0304 5708881
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
