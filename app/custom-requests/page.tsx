"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { Sparkles, Gift, Check, Palette, Heart, MessageCircle, Send, CheckCircle2 } from "lucide-react"

export default function CustomRequestsPage() {
  const [occasion, setOccasion] = useState("Birthday")
  const [theme, setTheme] = useState("Green & Gold")
  const [budget, setBudget] = useState("Rs. 4,000 - Rs. 6,000")
  const [selectedItems, setSelectedItems] = useState<string[]>([
    "Handwritten Calligraphy Card",
    "Assorted Chocolates",
  ])
  const [customName, setCustomName] = useState("")
  const [phone, setPhone] = useState("")
  const [notes, setNotes] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const occasions = ["Birthday", "Anniversary", "Wedding / Nikah", "Graduation", "Corporate", "Other"]
  const themes = ["Green & Gold", "Blush Pink & Rose", "Midnight Black & Gold", "Lavender & Silver", "Royal Maroon & Champagne", "Custom Mix"]
  const availableItems = [
    "Plush Teddy Bear",
    "Handwritten Calligraphy Card",
    "Personalized Polaroid Photos",
    "Message in a Glass Bottle",
    "Assorted Gourmet Chocolates",
    "Scented Luxury Candle",
    "Custom Mug or Tumbler",
    "Fairy Lights & Confetti",
  ]

  const toggleItem = (item: string) => {
    if (selectedItems.includes(item)) {
      setSelectedItems(selectedItems.filter((i) => i !== item))
    } else {
      setSelectedItems([...selectedItems, item])
    }
  }

  const generatedWhatsAppMessage = encodeURIComponent(
    `*Custom Gift Box Request - Alora.pk*%0A` +
    `*Customer:* ${customName || "Customer"}%0A` +
    `*Phone:* ${phone || "N/A"}%0A` +
    `*Occasion:* ${occasion}%0A` +
    `*Color Theme:* ${theme}%0A` +
    `*Budget:* ${budget}%0A` +
    `*Selected Items:* ${selectedItems.join(", ")}%0A` +
    `*Special Instructions:* ${notes || "None"}`
  )

  const directWhatsAppUrl = `https://wa.me/923045708881?text=${generatedWhatsAppMessage}`

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 flex flex-col selection:bg-amber-200">
      <Header />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-8 pb-12 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                <Sparkles size={14} className="text-amber-700" />
                Bespoke Gifting Studio
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-6 leading-tight">
                Design Your <span className="italic font-light text-amber-800">Custom Box</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto font-normal leading-relaxed">
                Build your dream personalized gift box. Pick your occasion, theme, goodies, and budget, and let our artisans bring it to life.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Builder Form */}
        <section className="container-custom px-4 sm:px-6 mb-16">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-12 border border-neutral-200/80 shadow-xl">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="font-serif text-3xl font-bold text-neutral-900 mb-3">Custom Request Prepared!</h3>
                <p className="text-neutral-600 text-sm max-w-md mx-auto mb-8 leading-relaxed">
                  Click below to send your custom box specification directly to our designer team on WhatsApp for fast confirmation and photo previews.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold rounded-xl text-sm transition shadow-md"
                  >
                    <MessageCircle size={16} /> Open in WhatsApp
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center justify-center px-6 py-3.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-medium rounded-xl text-sm transition"
                  >
                    Modify Request
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* 1. Occasion */}
                <div>
                  <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-3">
                    1. Select Occasion
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {occasions.map((occ) => (
                      <button
                        type="button"
                        key={occ}
                        onClick={() => setOccasion(occ)}
                        className={`p-3 rounded-2xl border text-xs sm:text-sm font-semibold transition text-left flex items-center justify-between ${
                          occasion === occ
                            ? "border-amber-800 bg-amber-50 text-amber-900 shadow-sm"
                            : "border-neutral-200 hover:border-neutral-300 text-neutral-700 bg-white"
                        }`}
                      >
                        <span>{occ}</span>
                        {occasion === occ && <Check size={14} className="text-amber-800" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Color Theme */}
                <div>
                  <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-3">
                    2. Choose Color Palette / Aesthetic
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {themes.map((th) => (
                      <button
                        type="button"
                        key={th}
                        onClick={() => setTheme(th)}
                        className={`p-3 rounded-2xl border text-xs sm:text-sm font-semibold transition text-left flex items-center justify-between ${
                          theme === th
                            ? "border-amber-800 bg-amber-50 text-amber-900 shadow-sm"
                            : "border-neutral-200 hover:border-neutral-300 text-neutral-700 bg-white"
                        }`}
                      >
                        <span>{th}</span>
                        {theme === th && <Check size={14} className="text-amber-800" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Items Selection */}
                <div>
                  <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-3">
                    3. Pick What to Include Inside the Box (Select Multiple)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {availableItems.map((item) => {
                      const isSelected = selectedItems.includes(item)
                      return (
                        <button
                          type="button"
                          key={item}
                          onClick={() => toggleItem(item)}
                          className={`p-3.5 rounded-2xl border text-xs sm:text-sm font-medium transition text-left flex items-center justify-between ${
                            isSelected
                              ? "border-amber-800 bg-amber-50 text-amber-950 font-semibold"
                              : "border-neutral-200 text-neutral-700 hover:bg-neutral-50"
                          }`}
                        >
                          <span>{item}</span>
                          <span
                            className={`w-5 h-5 rounded-lg flex items-center justify-center border text-xs ${
                              isSelected
                                ? "bg-amber-800 border-amber-800 text-white"
                                : "border-neutral-300 bg-white"
                            }`}
                          >
                            {isSelected && <Check size={12} />}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 4. Budget Range */}
                <div>
                  <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2">
                    4. Estimated Budget Range
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 bg-neutral-50"
                  >
                    <option value="Rs. 2,500 - Rs. 3,500">Essential Box (Rs. 2,500 - Rs. 3,500)</option>
                    <option value="Rs. 4,000 - Rs. 6,000">Deluxe Box (Rs. 4,000 - Rs. 6,000)</option>
                    <option value="Rs. 6,500 - Rs. 10,000">Luxury Premium Box (Rs. 6,500 - Rs. 10,000)</option>
                    <option value="Rs. 10,000+">Grand VIP Celebration (Rs. 10,000+)</option>
                  </select>
                </div>

                {/* 5. Contact Details & Notes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sara Ali"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 bg-neutral-50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0304 5708881"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 bg-neutral-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Personalized Notes or Special Requests
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us any specific chocolates, name prints, delivery date, or photos you want included..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 bg-neutral-50 resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#855C08] hover:bg-[#6e4b06] text-white font-bold rounded-xl text-sm transition shadow-md"
                  >
                    <Send size={16} /> Submit Custom Request
                  </button>
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold rounded-xl text-sm transition shadow-md"
                  >
                    <MessageCircle size={16} /> Send via WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
