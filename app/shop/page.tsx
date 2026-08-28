"use client"

import React, { useState, useEffect, useMemo, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { QuickLookModal } from "@/components/quick-look-modal"
import { Reveal } from "@/components/reveal"
import { Search, Sparkles, Filter, Gift } from "lucide-react"

function ShopContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category")

  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("featured")

  const categories = [
    { label: "All Boxes", value: "All" },
    { label: "Birthday Boxes", value: "Birthday" },
    { label: "Anniversary Surprises", value: "Anniversary" },
    { label: "Corporate Gifts", value: "Corporate" },
    { label: "Custom Boxes", value: "Custom" },
    { label: "Add-ons & Cards", value: "Add-ons" },
  ]

  useEffect(() => {
    if (categoryParam) {
      const match = categories.find(
        (c) => c.value.toLowerCase() === categoryParam.toLowerCase() || c.label.toLowerCase().includes(categoryParam.toLowerCase())
      )
      if (match) {
        setSelectedCategory(match.value)
      }
    }
  }, [categoryParam])

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products")
        const data = await res.json()
        if (data.success && data.products) {
          setProducts(data.products)
        }
      } catch (err) {
        console.error("Failed to load products", err)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchCat =
          selectedCategory === "All" ||
          (p.category && p.category.toLowerCase() === selectedCategory.toLowerCase()) ||
          (selectedCategory === "Add-ons" && (p.category?.toLowerCase() === "addons" || p.name.toLowerCase().includes("card") || p.name.toLowerCase().includes("chocolate")))
        
        const matchSearch =
          !searchQuery.trim() ||
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category?.toLowerCase().includes(searchQuery.toLowerCase())

        return matchCat && matchSearch
      })
      .sort((a, b) => {
        if (sortBy === "price-low") {
          const pA = parseInt(a.price.replace(/[^\d]/g, "")) || 0
          const pB = parseInt(b.price.replace(/[^\d]/g, "")) || 0
          return pA - pB
        }
        if (sortBy === "price-high") {
          const pA = parseInt(a.price.replace(/[^\d]/g, "")) || 0
          const pB = parseInt(b.price.replace(/[^\d]/g, "")) || 0
          return pB - pA
        }
        return 0
      })
  }, [products, selectedCategory, searchQuery, sortBy])

  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 flex flex-col selection:bg-amber-100 relative">
      <Header />

      <main className="flex-1 pt-28 pb-20">
        {/* Page Hero */}
        <section className="relative pt-6 pb-12 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f4efe6] border border-[#dfd5c4] text-[#704d05] text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
                <Sparkles size={14} className="text-[#855C08]" />
                Handcrafted Collections
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-4">
                Explore Our <span className="italic font-light text-[#855C08]">Gift Boxes</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-neutral-600 max-w-2xl mx-auto text-base sm:text-lg">
                Thoughtfully curated for birthdays, anniversaries, corporate celebrations, and custom personalized moments.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Filter Bar */}
        <section className="container-custom px-4 sm:px-6 mb-12">
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-neutral-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    selectedCategory === cat.value
                      ? "bg-[#16271c] text-white shadow-sm"
                      : "bg-[#f8f6f2] hover:bg-[#efebe2] text-neutral-700 border border-neutral-200/60"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search & Sort Controls */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-56">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search gifts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-neutral-50 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-600/30"
                />
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="py-2 px-3 text-xs sm:text-sm bg-neutral-50 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-600/30 font-medium text-neutral-700"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="container-custom px-4 sm:px-6">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-96 rounded-2xl bg-neutral-200/60 animate-pulse" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-neutral-200 max-w-xl mx-auto p-8 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-800 flex items-center justify-center mx-auto mb-4">
                <Gift size={28} />
              </div>
              <h3 className="text-xl font-bold font-serif text-neutral-900 mb-2">No Gift Boxes Found</h3>
              <p className="text-sm text-neutral-600 mb-6">
                We couldn&apos;t find any items matching your selected filter. Try choosing another category or request a fully custom gift box!
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <button
                  onClick={() => {
                    setSelectedCategory("All")
                    setSearchQuery("")
                  }}
                  className="px-5 py-2.5 bg-neutral-900 text-white rounded-xl text-xs font-bold transition hover:bg-neutral-800"
                >
                  Reset Filters
                </button>
                <a
                  href="/custom-requests"
                  className="px-5 py-2.5 bg-[#855C08] text-white rounded-xl text-xs font-bold transition hover:bg-[#6e4b06]"
                >
                  Request Custom Box
                </a>
              </div>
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
                  transition: { staggerChildren: 0.1 },
                },
              }}
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
                    },
                  }}
                >
                  <ProductCard
                    product={product}
                    onQuickLook={(prod) => {
                      setSelectedProduct(prod)
                      setIsModalOpen(true)
                    }}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>
      </main>

      <QuickLookModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedProduct(null)
        }}
      />

      <Footer />
    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#faf8f5]" />}>
      <ShopContent />
    </Suspense>
  )
}
