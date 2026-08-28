"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import {
  Mail,
  Phone,
  MessageCircle,
  Instagram,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  Gift,
  HeartHandshake
} from "lucide-react"

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    occasion: "Birthday Box",
    message: "",
  })

  const handleCopy = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text)
    if (type === "email") {
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } else {
      setCopiedPhone(true)
      setTimeout(() => setCopiedPhone(false), 2000)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
  }

  const whatsappMessage = encodeURIComponent(
    `Hi Alora.pk! My name is ${formData.name || "Customer"}. I am inquiring about ${formData.occasion}: ${formData.message || "I would like to know more about your customized gift boxes."}`
  )

  const directWhatsappUrl = `https://wa.me/923045708881?text=${whatsappMessage}`

  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 flex flex-col selection:bg-amber-200">
      <Header />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-8 pb-16 px-4 sm:px-6">
          {/* Subtle Background Glows */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-amber-200/40 via-rose-100/30 to-amber-100/20 blur-3xl -z-10 rounded-full pointer-events-none" />

          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                <Sparkles size={14} className="text-amber-700" />
                We are here to help
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-6 leading-tight">
                Get in Touch with <span className="italic font-light text-amber-800">Alora</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto font-normal leading-relaxed">
                Have a question about a customized gift box, bulk corporate orders, or delivery? Reach out to us directly or send a message below.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Contact Methods Cards */}
        <section className="container-custom px-4 sm:px-6 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Phone & WhatsApp Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-amber-100 shadow-lg shadow-amber-900/5 hover:shadow-xl hover:border-amber-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 mb-5 shadow-sm">
                  <Phone size={22} />
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">Available on Call & WhatsApp</span>
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Phone & WhatsApp</h3>
                <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                  Call us or chat instantly on WhatsApp for custom box inquiries and rapid support.
                </p>
                <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200/80 mb-4 font-mono font-bold text-base sm:text-lg text-neutral-900 flex items-center justify-between">
                  <span>0304 5708881</span>
                  <button
                    onClick={() => handleCopy("03045708881", "phone")}
                    className="p-1.5 text-neutral-500 hover:text-amber-800 transition rounded-lg hover:bg-neutral-200"
                    title="Copy Phone Number"
                    type="button"
                  >
                    {copiedPhone ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <a
                  href="tel:03045708881"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-bold transition shadow-sm"
                >
                  <Phone size={14} />
                  Call Now
                </a>
                <a
                  href="https://wa.me/923045708881?text=Hi%20Alora.pk,%20I%20would%20like%20to%20inquire%20about%20gift%20boxes."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl text-xs font-bold transition shadow-sm"
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-amber-100 shadow-lg shadow-amber-900/5 hover:shadow-xl hover:border-amber-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 mb-5 shadow-sm">
                  <Mail size={22} />
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-amber-800 uppercase tracking-wide">Direct Inbox</span>
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Email Us</h3>
                <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                  Send us your detailed orders, receipts, corporate proposals, or feedback anytime.
                </p>
                <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200/80 mb-4 font-mono font-medium text-xs sm:text-sm text-neutral-900 flex items-center justify-between truncate">
                  <span className="truncate">mahrajput22@gmail.com</span>
                  <button
                    onClick={() => handleCopy("mahrajput22@gmail.com", "email")}
                    className="p-1.5 text-neutral-500 hover:text-amber-800 transition rounded-lg hover:bg-neutral-200 flex-shrink-0"
                    title="Copy Email Address"
                    type="button"
                  >
                    {copiedEmail ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="mailto:mahrajput22@gmail.com?subject=Inquiry%20from%20Alora.pk%20Customer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#855C08] hover:bg-[#6e4b06] text-white rounded-xl text-xs font-bold transition shadow-sm"
                >
                  <Mail size={14} />
                  Send Email
                </a>
              </div>
            </motion.div>

            {/* Social & Nationwide Delivery Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-amber-100 shadow-lg shadow-amber-900/5 hover:shadow-xl hover:border-amber-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 mb-5 shadow-sm">
                  <Instagram size={22} />
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-rose-700 uppercase tracking-wide">Instagram Community</span>
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Instagram & Delivery</h3>
                <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                  Follow our page for latest box reveals, customer unboxing videos, and exclusive drops.
                </p>
                <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200/80 mb-4 text-xs text-neutral-700 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-amber-700" />
                    <span>Nationwide Delivery across Pakistan</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-amber-700" />
                    <span>Mon - Sun: 10:00 AM – 10:00 PM</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://www.instagram.com/alora_.pk?igsi=MXc1YWV2N21hcnc2ZA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-600 hover:opacity-90 text-white rounded-xl text-xs font-bold transition shadow-sm"
                >
                  <Instagram size={14} />
                  Visit @alora_.pk
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Form & Information Split Section */}
        <section className="container-custom px-4 sm:px-6">
          <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-neutral-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Brand & Details */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#20180d] via-[#2f2214] to-[#1a1309] text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-6">
                  <Gift size={13} />
                  Customized With Love
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                  Let’s Make Your Gift Unforgettable
                </h2>

                <p className="text-neutral-300 text-sm leading-relaxed mb-8 font-light">
                  Whether you have a custom gift concept, need a personalized card with handmade calligraphy, or have questions regarding express courier delivery, our dedicated gifting team is here to assist.
                </p>

                <div className="space-y-4 text-sm text-neutral-200">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 text-amber-400">
                      <Phone size={16} />
                    </div>
                    <div>
                      <p className="font-medium text-white">Call / WhatsApp Support</p>
                      <a href="tel:03045708881" className="text-neutral-300 hover:text-amber-300 transition">0304 5708881</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 text-amber-400">
                      <Mail size={16} />
                    </div>
                    <div>
                      <p className="font-medium text-white">Direct Email</p>
                      <a href="mailto:mahrajput22@gmail.com" className="text-neutral-300 hover:text-amber-300 transition text-xs sm:text-sm">mahrajput22@gmail.com</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 text-amber-400">
                      <HeartHandshake size={16} />
                    </div>
                    <div>
                      <p className="font-medium text-white">Personalized Gifting</p>
                      <p className="text-neutral-300 text-xs">Handcrafted boxes with custom cards & goodies</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-white/10 text-xs text-neutral-400">
                Alora.pk • Delivering smiles across Pakistan
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <div className="lg:col-span-7 p-8 sm:p-12 bg-white flex flex-col justify-center">
              {formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5 shadow-sm">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-900 mb-3">
                    Thank You, {formData.name || "Valued Customer"}!
                  </h3>
                  <p className="text-neutral-600 text-sm max-w-md mx-auto mb-6 leading-relaxed">
                    We have received your message. You can also connect immediately on WhatsApp with your query for rapid assistance.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={directWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl text-sm font-bold transition shadow-md"
                    >
                      <MessageCircle size={16} />
                      Continue on WhatsApp
                    </a>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="inline-flex items-center justify-center px-6 py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-xl text-sm font-medium transition"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="mb-2">
                    <h3 className="text-2xl font-bold text-neutral-900 mb-1 font-serif">Send us a Message</h3>
                    <p className="text-xs sm:text-sm text-neutral-500">
                      Fill in the details below and we will get back to you promptly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ayesha Khan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 focus:border-amber-600 transition bg-neutral-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="03XX XXXXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 focus:border-amber-600 transition bg-neutral-50/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 focus:border-amber-600 transition bg-neutral-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                        Occasion / Inquiry Type
                      </label>
                      <select
                        value={formData.occasion}
                        onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 focus:border-amber-600 transition bg-neutral-50/50"
                      >
                        <option value="Birthday Box">Birthday Gift Box</option>
                        <option value="Anniversary Surprise">Anniversary Surprise</option>
                        <option value="Custom Gift Box">Fully Custom Gift Box</option>
                        <option value="Corporate / Bulk Orders">Corporate / Bulk Orders</option>
                        <option value="Order Tracking / Support">Order Tracking / Support</option>
                        <option value="Other">Other Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                      Your Message / Special Requests *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us what you are looking for (items, theme, colors, delivery date, etc.)..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 focus:border-amber-600 transition bg-neutral-50/50 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#855C08] hover:bg-[#6e4b06] text-white rounded-xl text-sm font-bold transition shadow-md hover:shadow-lg active:scale-98"
                    >
                      <Send size={16} />
                      Send Message
                    </button>
                    <a
                      href={directWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl text-sm font-bold transition shadow-md hover:shadow-lg"
                    >
                      <MessageCircle size={16} />
                      Send via WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
