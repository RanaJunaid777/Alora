"use client"

import React, { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { Star, Sparkles, Heart, Quote, CheckCircle2, MessageCircle } from "lucide-react"

export default function TestimonialsPage() {
  const [filter, setFilter] = useState("All")

  const reviews = [
    {
      id: 1,
      name: "Ayesha Malik",
      city: "Lahore",
      occasion: "Birthday Box",
      rating: 5,
      date: "2 days ago",
      text: "The Green Teddy box was even more adorable in person! The packaging was so aesthetic and the handwritten card made my sister cry tears of joy. Outstanding service!",
      verified: true,
    },
    {
      id: 2,
      name: "Hamza Tariq",
      city: "Karachi",
      occasion: "Anniversary Surprise",
      rating: 5,
      date: "1 week ago",
      text: "Ordered an anniversary surprise box with personalized photos and chocolates. Delivered right on the day and my wife loved every single detail. 10/10 recommended!",
      verified: true,
    },
    {
      id: 3,
      name: "Fatima Noor",
      city: "Islamabad",
      occasion: "Custom Gift Box",
      rating: 5,
      date: "2 weeks ago",
      text: "I needed a customized box on short notice. The team communicated so warmly on WhatsApp and made the exact color theme I requested. Super fast dispatch!",
      verified: true,
    },
    {
      id: 4,
      name: "Zainab Raza",
      city: "Rawalpindi",
      occasion: "Birthday Box",
      rating: 5,
      date: "3 weeks ago",
      text: "The Pink Memories chocolate box was top notch. High quality ribbon, delicious chocolates, and very classy finishing. Definitely ordering again for upcoming events.",
      verified: true,
    },
    {
      id: 5,
      name: "Bilal Ahmed",
      city: "Faisalabad",
      occasion: "Corporate Gifts",
      rating: 5,
      date: "1 month ago",
      text: "We ordered 20 corporate appreciation boxes for our team. Every box was consistent, elegant, and neatly branded. Alora.pk is the best gifting service in Pakistan.",
      verified: true,
    },
    {
      id: 6,
      name: "Hira Usman",
      city: "Multan",
      occasion: "Birthday Box",
      rating: 5,
      date: "1 month ago",
      text: "Living abroad, I wanted to send a birthday gift to my best friend in Pakistan. Alora made the entire process so seamless and updated me at every step!",
      verified: true,
    },
  ]

  const filteredReviews = filter === "All" ? reviews : reviews.filter((r) => r.occasion === filter)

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
                Customer Stories & Love
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-6 leading-tight">
                Loved by <span className="italic font-light text-amber-800">Thousands</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg sm:text-xl text-neutral-600 max-w-3xl mx-auto font-normal leading-relaxed">
                Read authentic unboxing experiences and reviews from our valued customers across Pakistan and overseas.
              </p>
            </Reveal>

            {/* Overall Rating Banner */}
            <Reveal delay={0.3}>
              <div className="mt-8 inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full border border-amber-200 shadow-md">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <span className="font-bold text-neutral-900 text-sm">4.98 / 5.0</span>
                <span className="text-xs text-neutral-500">• Based on 500+ verified customer reviews</span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Filter Buttons */}
        <section className="container-custom px-4 sm:px-6 mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
            {["All", "Birthday Box", "Anniversary Surprise", "Custom Gift Box", "Corporate Gifts"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  filter === cat
                    ? "bg-neutral-900 text-white shadow-sm"
                    : "bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Reviews Grid */}
        <section className="container-custom px-4 sm:px-6 mb-20">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((rev, idx) => (
              <Reveal key={rev.id} delay={idx * 0.05}>
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-neutral-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex text-amber-500">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} size={15} fill="currentColor" />
                        ))}
                      </div>
                      <Quote size={20} className="text-amber-800/20" />
                    </div>

                    <p className="text-neutral-700 text-sm sm:text-base leading-relaxed mb-6 italic">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-neutral-900 flex items-center gap-1.5">
                        {rev.name}
                        {rev.verified && (
                          <span title="Verified Customer" className="inline-flex">
                            <CheckCircle2 size={13} className="text-emerald-600" />
                          </span>
                        )}
                      </h4>
                      <p className="text-xs text-neutral-500">{rev.city}, Pakistan</p>
                    </div>
                    <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                      {rev.occasion}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Share your review CTA */}
        <section className="container-custom px-4 sm:px-6">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#2a1d0f] to-[#3d2a15] rounded-3xl p-8 sm:p-12 text-white text-center shadow-xl">
            <Heart size={32} className="text-rose-400 mx-auto mb-4" />
            <h3 className="font-serif text-3xl font-bold mb-3">Recently Received an Alora Box?</h3>
            <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto mb-8">
              We would love to feature your unboxing experience on our Instagram & Website!
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="https://www.instagram.com/alora_.pk?igsi=MXc1YWV2N21hcnc2ZA=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-600 hover:opacity-95 text-white font-bold rounded-xl text-sm transition shadow-lg"
              >
                Tag us @alora_.pk
              </a>
              <a
                href="https://wa.me/923045708881?text=Hi%20Alora.pk,%20I%20would%20like%20to%20share%20my%20feedback%20on%20my%20recent%20box!"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold rounded-xl text-sm transition shadow-lg"
              >
                <MessageCircle size={16} /> Send Review via WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
