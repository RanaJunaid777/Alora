"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Check, Mail, Gift, Sparkles } from "lucide-react"
import { Reveal } from "./reveal"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isValid, setIsValid] = useState(true)

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateEmail(email)) {
      setIsSubmitted(true)
      setIsValid(true)
    } else {
      setIsValid(false)
    }
  }

  return (
    <section className="py-24 lg:py-36 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fdf3e8] via-[#fff9f4] to-[#fdeee5]" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-amber-200/25 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-rose-200/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 container-custom">
        <Reveal>
          <div className="max-w-3xl mx-auto">
            <div className="rounded-3xl bg-white/70 backdrop-blur-xl border border-amber-200/50 shadow-[0_20px_80px_rgba(180,100,0,0.12)] overflow-hidden">
              {/* Top decorative band */}
              <div className="h-1.5 bg-gradient-to-r from-amber-400 via-rose-400 to-purple-400" />

              <div className="p-10 lg:p-14">
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-rose-500 flex items-center justify-center shadow-lg">
                    <Gift className="w-8 h-8 text-white" />
                  </div>
                </div>

                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-amber-700/70 mb-4">
                    <Sparkles className="w-3 h-3" />
                    Newsletter
                    <Sparkles className="w-3 h-3" />
                  </div>
                  <h2 className="font-serif text-3xl lg:text-4xl font-bold text-neutral-900 mb-4 leading-snug">
                    Never miss a{" "}
                    <span className="italic font-light text-amber-700">special occasion.</span>
                  </h2>
                  <p className="text-neutral-600 text-lg max-w-md mx-auto leading-relaxed">
                    Join <strong className="text-neutral-800">2,400+</strong> gift lovers — get
                    exclusive discounts, new designs & gifting inspiration delivered to your inbox.
                  </p>
                </div>

                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <Mail size={18} className="text-neutral-400" />
                      </div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          setIsValid(true)
                        }}
                        placeholder="Enter your email address"
                        className={`w-full pl-12 pr-4 py-4 bg-white border-2 rounded-2xl text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-0 transition-all duration-200 text-sm ${
                          !isValid
                            ? "border-red-300 focus:border-red-400"
                            : "border-neutral-200 focus:border-amber-400"
                        }`}
                      />
                    </div>

                    {!isValid && (
                      <motion.p
                        className="text-sm text-red-500 text-center"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        Please enter a valid email address
                      </motion.p>
                    )}

                    <motion.button
                      type="submit"
                      className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-amber-300/40 transition-all duration-300 text-sm"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Subscribe — It&apos;s Free
                    </motion.button>
                  </form>
                ) : (
                  <motion.div
                    className="text-center py-8 max-w-md mx-auto"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check size={28} className="text-emerald-600" />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-2">
                      Welcome to Alora.pk! 🎉
                    </h3>
                    <p className="text-neutral-600">
                      You&apos;re in! Check your inbox for a special welcome offer.
                    </p>
                  </motion.div>
                )}

                <p className="text-xs text-neutral-400 text-center mt-6">
                  No spam, ever. Unsubscribe at any time.{" "}
                  <a href="/privacy-policy" className="underline hover:text-neutral-600 transition-colors">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
