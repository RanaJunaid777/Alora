"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ProductCard } from "./product-card"
import { QuickLookModal } from "./quick-look-modal"
import { Reveal } from "./reveal"
import { ArrowRight, Sparkles, Palette } from "lucide-react"
import Link from "next/link"

import Image from "next/image"

// Light logo-matched color themes
const COLOR_THEMES = [
  {
    id: "trio",
    name: "Logo Trio",
    label: "Trio Blend",
    bgClass: "bg-gradient-to-br from-[#f2f7f3] via-[#fdf9f4] to-[#fdf4e2]",
    orb1: "bg-[#c9a84c]/20", // Light Gold glow
    orb2: "bg-[#2d5a3d]/15", // Light Green glow
    orb3: "bg-[#5c3a22]/15", // Light Brown glow
    badge: "bg-amber-100/90 text-amber-900 border-amber-300/80",
  },
  {
    id: "green",
    name: "Olive Green",
    label: "Sage Green",
    bgClass: "bg-gradient-to-br from-[#ebf4ec] via-[#f7faf8] to-[#e4f0e6]",
    orb1: "bg-[#2d5a3d]/20",
    orb2: "bg-[#c9a84c]/15",
    orb3: "bg-[#16271c]/10",
    badge: "bg-emerald-100/90 text-emerald-900 border-emerald-300/80",
  },
  {
    id: "brown",
    name: "Artisan Brown",
    label: "Warm Mocha",
    bgClass: "bg-gradient-to-br from-[#f8f1ea] via-[#fdfaf7] to-[#f2e6dc]",
    orb1: "bg-[#7a4c28]/18",
    orb2: "bg-[#c9a84c]/15",
    orb3: "bg-[#3a2417]/10",
    badge: "bg-amber-100/90 text-amber-900 border-amber-400/80",
  },
  {
    id: "golden",
    name: "Imperial Gold",
    label: "Champagne Gold",
    bgClass: "bg-gradient-to-br from-[#fef8eb] via-[#fffdf9] to-[#faf0d2]",
    orb1: "bg-[#c9a84c]/25",
    orb2: "bg-[#e2c068]/20",
    orb3: "bg-[#f5e1a4]/30",
    badge: "bg-amber-100/90 text-amber-900 border-amber-300/80",
  },
]

// Animated floating gift box positions
const FLOATING_ANIMATED_BOXES = [
  { src: "/gift-box-1.png", top: "4%", left: "3%", size: 68, rotate: [0, 10, -10, 0], y: [-16, 16, -16], duration: 6, delay: 0 },
  { src: "/gift-box-2.png", top: "8%", right: "4%", size: 76, rotate: [0, -12, 12, 0], y: [18, -18, 18], duration: 7, delay: 0.5 },
  { src: "/gift-box-3.png", top: "38%", left: "2%", size: 72, rotate: [0, 14, -8, 0], y: [-20, 20, -20], duration: 8, delay: 1 },
  { src: "/gift-box-4.png", top: "44%", right: "2%", size: 70, rotate: [0, -10, 14, 0], y: [16, -16, 16], duration: 6.5, delay: 1.5 },
  { src: "/gift-box-1.png", bottom: "6%", left: "5%", size: 64, rotate: [0, 8, -12, 0], y: [-14, 14, -14], duration: 7.2, delay: 0.8 },
  { src: "/gift-box-3.png", bottom: "8%", right: "5%", size: 68, rotate: [0, -14, 10, 0], y: [15, -15, 15], duration: 6.8, delay: 1.2 },
]

export function FeaturedProducts() {
  const [products, setProducts] = useState<any[]>([])
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [activeTheme, setActiveTheme] = useState(COLOR_THEMES[0])

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch("/api/products")
        const data = await res.json()
        if (data.success && data.products) {
          setProducts(data.products)
        }
      } catch (e) {
        console.error("Failed to load products", e)
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [])

  const handleQuickLook = (product: any) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  return (
    <section
      className={`relative py-20 lg:py-32 overflow-hidden transition-colors duration-700 ${activeTheme.bgClass}`}
      id="featured-products"
    >
      {/* Soft Ambient Glows in Logo Colors (Green, Brown, Gold) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          key={activeTheme.id + "-orb1"}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className={`absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full blur-[100px] ${activeTheme.orb1}`}
        />
        <motion.div
          key={activeTheme.id + "-orb2"}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className={`absolute top-1/2 -right-32 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[110px] ${activeTheme.orb2}`}
        />
        <motion.div
          key={activeTheme.id + "-orb3"}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className={`absolute -bottom-28 left-1/3 w-[500px] h-[500px] rounded-full blur-[100px] ${activeTheme.orb3}`}
        />

        {/* Floating Animated Gift Boxes */}
        {FLOATING_ANIMATED_BOXES.map((box, idx) => (
          <motion.div
            key={idx}
            className="absolute opacity-80 md:opacity-90 transition-opacity filter drop-shadow-[0_8px_25px_rgba(0,0,0,0.1)]"
            style={{
              top: box.top,
              bottom: box.bottom,
              left: box.left,
              right: box.right,
              width: box.size,
              height: box.size,
            }}
            animate={{
              y: box.y,
              rotate: box.rotate,
            }}
            transition={{
              duration: box.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: box.delay,
            }}
          >
            <Image
              src={box.src}
              alt="Animated Gift Box"
              width={box.size}
              height={box.size}
              className="w-full h-full object-contain"
            />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 container-custom">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 gap-6">
            <div>
              {/* Header Badge */}
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border backdrop-blur-md text-xs font-bold tracking-widest uppercase mb-4 shadow-sm transition-all ${activeTheme.badge}`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
                Handpicked Luxury Boxes
              </div>

              {/* Title */}
              <h2 className="font-serif text-4xl lg:text-6xl text-neutral-900 mb-4 leading-tight">
                Featured{" "}
                <span className="italic font-light bg-gradient-to-r from-amber-800 via-amber-700 to-yellow-600 bg-clip-text text-transparent">
                  Collection
                </span>
              </h2>

              <p className="text-base sm:text-lg text-neutral-600 max-w-xl font-light leading-relaxed">
                Our most beloved gift boxes — handcrafted with royal velvet, satin ribbons, and bespoke personalized keepsakes.
              </p>
            </div>

            {/* Right Controls: Logo Color Theme Switcher & Shop Link */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Logo Color Switcher */}
              <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-white/80 border border-neutral-200/80 backdrop-blur-md shadow-sm">
                <div className="px-2 text-[11px] font-semibold text-neutral-500 hidden md:flex items-center gap-1">
                  <Palette size={12} className="text-amber-700" />
                  <span>Color:</span>
                </div>
                {COLOR_THEMES.map((theme) => {
                  const isSelected = activeTheme.id === theme.id
                  return (
                    <button
                      key={theme.id}
                      onClick={() => setActiveTheme(theme)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                        isSelected
                          ? "bg-gradient-to-r from-amber-600 to-amber-500 text-white font-bold shadow-sm scale-105"
                          : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          theme.id === "green"
                            ? "bg-emerald-600"
                            : theme.id === "brown"
                            ? "bg-amber-800"
                            : theme.id === "golden"
                            ? "bg-yellow-500"
                            : "bg-gradient-to-r from-emerald-600 via-amber-800 to-yellow-500"
                        }`}
                      />
                      <span>{theme.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* View All Products Link */}
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2 text-neutral-900 font-semibold hover:text-amber-800 transition-colors duration-200 whitespace-nowrap flex-shrink-0 text-sm px-4 py-2 rounded-full bg-white hover:bg-neutral-50 border border-neutral-200/80 shadow-sm"
              >
                View All Products
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200 text-amber-700" />
              </Link>
            </div>
          </div>
        </Reveal>

        {loading ? (
          // Skeleton loader
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-[28px] bg-neutral-100 animate-pulse aspect-[25/36] shadow-sm"
              />
            ))}
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 },
              },
            }}
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
                  },
                }}
              >
                <Reveal delay={index * 0.1}>
                  <ProductCard product={product} onQuickLook={handleQuickLook} />
                </Reveal>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Bottom CTA */}
        {!loading && products.length > 0 && (
          <Reveal delay={0.3}>
            <div className="text-center mt-14">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2.5 px-10 py-4 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white font-bold text-base rounded-full shadow-lg hover:shadow-amber-400/30 hover:scale-105 transition-all duration-300 active:scale-95"
              >
                <span>Shop All Gift Boxes</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </Reveal>
        )}
      </div>

      <QuickLookModal product={selectedProduct} isOpen={isModalOpen} onClose={closeModal} />
    </section>
  )
}

