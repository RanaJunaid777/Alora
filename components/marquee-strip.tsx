"use client"

import { motion } from "framer-motion"
import { Sparkles, Gift, Heart, ShieldCheck, Truck, Star, Award } from "lucide-react"

const perks = [
  { icon: Truck, text: "Express Nationwide Delivery in Pakistan" },
  { icon: Sparkles, text: "Bespoke Wax Seals & Satin Ribbons" },
  { icon: Gift, text: "Handcrafted Luxury Gift Hampers" },
  { icon: Heart, text: "Custom Calligraphy Notes Included" },
  { icon: ShieldCheck, text: "100% Damage-Proof Fragile Care" },
  { icon: Star, text: "Rated 4.9/5 by 2,400+ Gifting Enthusiasts" },
  { icon: Award, text: "Artisan Quality Materials & Velvet Finishes" },
]

export function MarqueeStrip() {
  return (
    <div className="relative py-4 bg-gradient-to-r from-neutral-900 via-amber-950 to-neutral-900 text-amber-100 overflow-hidden border-y border-amber-500/20 shadow-inner">
      {/* Subtle glowing side masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-neutral-900 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-neutral-900 to-transparent z-10 pointer-events-none" />

      <div className="flex select-none">
        <motion.div
          className="flex flex-shrink-0 items-center gap-10 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 28,
            ease: "linear",
          }}
        >
          {[...perks, ...perks, ...perks, ...perks].map((item, idx) => {
            const Icon = item.icon
            return (
              <div key={idx} className="inline-flex items-center gap-3 text-xs sm:text-sm font-medium tracking-wide">
                <span className="p-1 rounded-full bg-amber-400/10 border border-amber-300/30 text-amber-300">
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="text-amber-100/90 hover:text-amber-300 transition-colors">
                  {item.text}
                </span>
                <span className="text-amber-500/50 ml-4 font-serif">✦</span>
              </div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
