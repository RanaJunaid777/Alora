"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Reveal } from "./reveal"
import { cn } from "@/lib/utils"
import { ArrowRight, CheckCircle } from "lucide-react"

const materials = [
  {
    id: "premium-velvet",
    name: "Premium Velvet",
    tagline: "Regal. Luxurious. Unforgettable.",
    description:
      "Our signature velvet finish wraps every gift in pure opulence. The deep, rich texture creates an unboxing experience so stunning, the box itself becomes a keepsake.",
    features: ["Silky-smooth texture", "Rich jewel-tone palette", "Ribbon & bow included"],
    backgroundImage:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=2040&auto=format&fit=crop",
    accent: "from-[#16271c]/95 to-[#2d5a3d]/80", // Logo Dark Green gradient
    badge: "Most Popular",
    badgeColor: "bg-[#16271c]", // Logo Dark Green
  },
  {
    id: "matte-elegance",
    name: "Matte Elegance",
    tagline: "Refined. Sophisticated. Timeless.",
    description:
      "Understated luxury at its finest. Our matte boxes feature subtle metallic foil accents that catch the light beautifully — the perfect choice for those with impeccable taste.",
    features: ["Soft-touch matte finish", "Metallic foil detailing", "Premium ribbon closure"],
    backgroundImage:
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=2040&auto=format&fit=crop",
    accent: "from-slate-900/80 to-zinc-800/80",
    badge: "Editor's Pick",
    badgeColor: "bg-slate-600",
  },
  {
    id: "eco-friendly",
    name: "Eco-Friendly",
    tagline: "Beautiful. Sustainable. Conscious.",
    description:
      "Give a gift that loves the earth. Our eco-friendly packaging uses recycled and FSC-certified materials without sacrificing a single ounce of elegance or beauty.",
    features: ["100% recycled materials", "Natural kraft textures", "Biodegradable packaging"],
    backgroundImage:
      "https://images.unsplash.com/photo-1511269366734-cd31206dfd8f?q=80&w=2040&auto=format&fit=crop",
    accent: "from-emerald-900/80 to-teal-900/80",
    badge: "Eco Choice",
    badgeColor: "bg-emerald-600",
  },
]

export function MaterialsSection() {
  const [activeMaterial, setActiveMaterial] = useState("premium-velvet")

  const active = materials.find((m) => m.id === activeMaterial) || materials[0]

  return (
    <section className="relative min-h-screen overflow-hidden" id="materials">
      {/* Background images */}
      <div className="absolute inset-0 z-0">
        {materials.map((material) => (
          <motion.div
            key={material.id}
            className="absolute inset-0"
            initial={{ opacity: material.id === activeMaterial ? 1 : 0 }}
            animate={{ opacity: material.id === activeMaterial ? 1 : 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <Image
              src={material.backgroundImage}
              alt={`${material.name} packaging`}
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        ))}
        {/* Gradient overlay */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            className={cn("absolute inset-0 bg-gradient-to-r", active.accent)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container-custom w-full py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text content */}
            <div>
              {/* Section label */}
              <Reveal>
                <motion.p
                  className="text-xs font-bold tracking-[0.3em] uppercase text-amber-300/80 mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  Packaging Materials
                </motion.p>
              </Reveal>

              {/* Animated heading */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id + "-heading"}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <h2 className="font-serif text-5xl lg:text-7xl font-bold text-white mb-3 leading-tight">
                    {active.name}
                  </h2>
                  <p className="text-amber-200/90 text-lg font-medium italic mb-6">
                    {active.tagline}
                  </p>
                  <p className="text-white/75 text-base lg:text-lg leading-relaxed mb-8 max-w-lg">
                    {active.description}
                  </p>

                  {/* Feature list */}
                  <ul className="space-y-3 mb-10">
                    {active.features.map((feat, i) => (
                      <motion.li
                        key={feat}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.1 }}
                        className="flex items-center gap-3 text-white/85"
                      >
                        <CheckCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
                        <span className="font-medium">{feat}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* CTA */}
              <Reveal delay={0.2}>
                <a
                  href="/shop"
                  className="group inline-flex items-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full shadow-lg hover:shadow-amber-500/30 hover:scale-105 transition-all duration-300"
                >
                  Shop This Style
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </Reveal>
            </div>

            {/* Right: Material selector cards */}
            <div className="space-y-4">
              {materials.map((material, index) => (
                <motion.button
                  key={material.id}
                  onClick={() => setActiveMaterial(material.id)}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={cn(
                    "w-full text-left p-5 rounded-2xl border transition-all duration-300 backdrop-blur-md",
                    activeMaterial === material.id
                      ? "bg-white/20 border-white/50 shadow-lg scale-[1.02]"
                      : "bg-white/8 border-white/15 hover:bg-white/15 hover:border-white/30"
                  )}
                  whileHover={{ scale: activeMaterial === material.id ? 1.02 : 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-white text-lg">{material.name}</h3>
                        <span
                          className={cn(
                            "text-xs font-semibold text-white px-2 py-0.5 rounded-full",
                            material.badgeColor
                          )}
                        >
                          {material.badge}
                        </span>
                      </div>
                      <p className="text-white/60 text-sm">{material.tagline}</p>
                    </div>
                    {activeMaterial === material.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-3 h-3 rounded-full bg-amber-400 flex-shrink-0"
                      />
                    )}
                  </div>
                </motion.button>
              ))}

              {/* Quote */}
              <motion.blockquote
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-6 pl-5 border-l-2 border-amber-400/50"
              >
                <p className="text-sm text-white/60 italic leading-relaxed">
                  &ldquo;The presentation is just as important as the gift inside — we make both
                  unforgettable.&rdquo;
                </p>
                <footer className="mt-2 text-xs text-amber-300/70 font-medium">— Alora.pk</footer>
              </motion.blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
