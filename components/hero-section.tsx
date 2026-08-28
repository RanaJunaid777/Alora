"use client"

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import { PackageCheck, Heart, ShieldCheck, Star, Sparkles, ShoppingBag, ArrowRight, Gift, Rotate3d, CheckCircle2 } from "lucide-react"
import { Reveal } from "./reveal"

function AnimatedText({
  text,
  delay = 0,
  className = "",
}: {
  text: string
  delay?: number
  className?: string
}) {
  return (
    <span className={className}>
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: delay + index * 0.025,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          style={{ display: char === " " ? "inline" : "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  )
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  // Interactive mouse parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 45, damping: 25 })
  const springY = useSpring(mouseY, { stiffness: 45, damping: 25 })

  useEffect(() => {
    setMounted(true)
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      const x = (e.clientX / innerWidth - 0.5) * 20
      const y = (e.clientY / innerHeight - 0.5) * 20
      mouseX.set(x)
      mouseY.set(y)
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15])
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Background Image with Cinematic Luxury Warm Overlay */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale: imageScale, y: imageY }}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1.05, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <Image
          src="/hero-bg.jpg"
          alt="Alora.pk – Luxury Personalized Gift Boxes"
          fill
          className="object-cover object-right md:object-center"
          priority
          sizes="100vw"
        />
        {/* Warm overlay allowing background texture while maintaining high contrast, but brightened */}
        <div className="absolute inset-0 bg-[#3d2a1b]/40 backdrop-brightness-100" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent lg:w-[70%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
      </motion.div>

      {/* Floating Animated Golden Light Orbs */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none z-[2] overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-amber-300/40 to-yellow-200/20 blur-[1px]"
              style={{
                width: Math.random() * 8 + 4,
                height: Math.random() * 8 + 4,
                left: `${5 + Math.random() * 90}%`,
                top: `${10 + Math.random() * 80}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                x: [-10, 10, -10],
                opacity: [0.2, 0.85, 0.2],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 5 + i * 1.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      )}

      {/* Main Content Area */}
      <motion.div
        className="relative z-10 w-full container-custom"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-4xl text-left">
          {/* Pill Badge with Shimmering Glow */}
          <Reveal>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-amber-300/30 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.2)] mb-6 hover:border-amber-300/60 transition-all cursor-default"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                Curated Luxury Gift Hampers
              </span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            </motion.div>
          </Reveal>

          {/* Main Headline */}
          <Reveal delay={0.1}>
            <h1 className="mb-6">

              {/* "Welcome to" — pale gold, wide spaced */}
              <span
                className="block uppercase tracking-[0.35em] text-sm font-medium mb-4"
                style={{ color: "#c9b084" }}
              >
                <AnimatedText text="Welcome to" delay={0.1} />
              </span>

              {/* "Alora Gift Shop" — Playfair bold, consistent Alora luxury champagne gold */}
              <motion.span
                whileHover={{
                  scale: [1, 1.05, 0.95, 1.08, 0.98, 1.03, 1],
                  rotate: [0, -1, 2, -2, 1, -1, 0],
                  y: [0, -4, 2, -5, 3, -2, 0],
                  transition: { duration: 0.8, ease: "easeInOut", repeat: Infinity },
                }}
                className="block font-bold mb-2 cursor-default inline-block"
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "clamp(3rem, 8vw, 6.5rem)",
                  lineHeight: 1.1,
                  background: "linear-gradient(135deg, #fff4dc 0%, #f5deb3 28%, #e8c98a 65%, #dfbe78 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 2px 14px rgba(223,190,120,0.35))",
                }}
              >
                Alora Gift Shop
              </motion.span>

              {/* Decorative underline — consistent Alora champagne gold */}
              <span
                className="block w-28 h-0.5 rounded-full mt-3"
                style={{ background: "linear-gradient(to right, #f5deb3, #dfbe78, transparent)" }}
              />

            </h1>
          </Reveal>

          {/* Subtitle Description */}
          <Reveal delay={0.25}>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-base sm:text-lg md:text-xl text-neutral-200 font-light mb-8 max-w-2xl leading-relaxed drop-shadow-md"
            >
              Bespoke gift boxes handcrafted with luxury satin ribbons, fine velvet packaging, and personalized touches. Designed to turn your special moments into eternal memories.
            </motion.p>
          </Reveal>

          {/* CTA Buttons */}
          <Reveal delay={0.35}>
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <motion.a
                href="#featured-products"
                animate={{
                  boxShadow: [
                    "0px 0px 15px rgba(245,166,35,0.4)",
                    "0px 0px 40px rgba(245,166,35,0.85)",
                    "0px 0px 15px rgba(245,166,35,0.4)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-300 text-neutral-950 text-base font-bold rounded-full hover:scale-[1.03] active:scale-95 transition-transform"
              >
                <ShoppingBag className="w-5 h-5 text-neutral-950" />
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <a
                href="/custom-requests"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-white/10 hover:bg-white/20 border border-white/25 hover:border-white/50 text-white text-base font-semibold rounded-full backdrop-blur-md hover:scale-[1.02] transition-all duration-300 active:scale-95 shadow-lg"
              >
                <Gift className="w-4 h-4 text-amber-300" />
                <span>Custom Box Request</span>
              </a>
            </div>
          </Reveal>

          {/* Live Ratings & Highlights */}
          <Reveal delay={0.45}>
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/15">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-white">4.9 / 5.0</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-amber-400/80" />
              <span className="text-sm text-neutral-300 font-medium">
                <strong className="text-white font-bold">2,400+</strong> Happy Celebrations Delivered
              </span>
            </div>
          </Reveal>
        </div>
      </motion.div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        onClick={() => {
          const el = document.getElementById("featured-products")
          el?.scrollIntoView({ behavior: "smooth" })
        }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/75 font-medium">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-white/40 flex items-start justify-center p-1">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-amber-400"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}


