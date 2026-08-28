"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Reveal } from "./reveal"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"

interface CollectionItem {
  id: string
  name: string
  image: string
  count: string
  link?: string
}

const defaultCollections: CollectionItem[] = [
  {
    id: "birthday-specials",
    name: "Birthday Specials",
    image: "https://images.unsplash.com/photo-1530103862676-de3c9de59f9e?q=80&w=600&auto=format&fit=crop",
    count: "24 options",
    link: "/shop?category=birthday",
  },
  {
    id: "anniversary-boxes",
    name: "Anniversary Boxes",
    image: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?q=80&w=600&auto=format&fit=crop",
    count: "18 options",
    link: "/shop?category=anniversary",
  },
  {
    id: "custom-memories",
    name: "Custom Memories",
    image: "https://images.unsplash.com/photo-1610260408226-5b62b70f0fa0?q=80&w=600&auto=format&fit=crop",
    count: "Fully Custom",
    link: "/custom-requests",
  },
  {
    id: "chocolate-bouquets",
    name: "Chocolate Bouquets",
    image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=600&auto=format&fit=crop",
    count: "12 options",
    link: "/shop?category=birthday",
  },
  {
    id: "corporate-gifts",
    name: "Corporate Gifts",
    image: "https://images.unsplash.com/photo-1574626154143-6902263d9061?q=80&w=600&auto=format&fit=crop",
    count: "Bulk Orders",
    link: "/shop?category=corporate",
  },
  {
    id: "for-him",
    name: "Gifts for Him",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600&auto=format&fit=crop",
    count: "15 options",
    link: "/shop",
  },
  {
    id: "for-her",
    name: "Gifts for Her",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=600&auto=format&fit=crop",
    count: "20 options",
    link: "/shop",
  },
]

export function CollectionStrip() {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [collections, setCollections] = useState<CollectionItem[]>(defaultCollections)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  useEffect(() => {
    async function loadCollections() {
      try {
        const res = await fetch("/api/collections")
        const data = await res.json()
        if (data.success && data.collections && data.collections.length > 0) {
          setCollections(data.collections)
        }
      } catch (err) {
        console.error("Failed to load collections from API", err)
      }
    }
    loadCollections()
  }, [])

  const updateScrollButtons = () => {
    if (!scrollRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
    setCanScrollLeft(scrollLeft > 10)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
  }

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({ left: dir === "right" ? 360 : -360, behavior: "smooth" })
  }

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const headingY = useTransform(scrollYProgress, [0, 0.5], [30, 0])

  return (
    <section ref={containerRef} className="py-20 lg:py-32 bg-[#fdf9f4] overflow-hidden">
      {/* Section header */}
      <div className="mb-12">
        <Reveal>
          <div className="container-custom">
            <motion.div style={{ y: headingY }} className="flex items-end justify-between">
              <div>
                <p className="text-xs font-bold tracking-[0.3em] uppercase text-amber-700/70 mb-3">
                  Browse by Category
                </p>
                <h2 className="font-serif text-5xl lg:text-6xl font-normal text-neutral-900 mb-3">
                  Our{" "}
                  <span className="font-bold italic bg-gradient-to-r from-amber-800 to-amber-600 bg-clip-text text-transparent">
                    Collections
                  </span>
                </h2>
                <p className="text-neutral-600 text-lg max-w-xl font-light">
                  Explore our curated gift categories — each crafted to make your special moments
                  truly unforgettable.
                </p>
              </div>

              {/* Scroll controls */}
              <div className="hidden lg:flex items-center gap-3 pb-2">
                <button
                  onClick={() => scroll("left")}
                  disabled={!canScrollLeft}
                  className="w-11 h-11 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-600 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scroll("right")}
                  disabled={!canScrollRight}
                  className="w-11 h-11 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-600 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>

      {/* Scrollable strip */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#fdf9f4] to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#fdf9f4] to-transparent z-10 pointer-events-none" />

        <div
          ref={scrollRef}
          onScroll={updateScrollButtons}
          className="flex gap-6 px-8 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {collections.map((collection, index) => {
            const href = collection.link || "/shop"

            return (
              <motion.div
                key={collection.id}
                className="flex-shrink-0 w-72 group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
              >
                <Link href={href} className="block">
                  {/* Image card */}
                  <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-4 shadow-[0_8px_30px_rgba(0,0,0,0.12)] group-hover:shadow-[0_16px_40px_rgba(0,0,0,0.22)] transition-shadow duration-400">
                    <Image
                      src={collection.image || "/placeholder.svg"}
                      alt={collection.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      sizes="288px"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* Count badge top-right */}
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {collection.count}
                    </div>

                    {/* Hover arrow */}
                    <motion.div
                      className="absolute bottom-4 right-4 w-9 h-9 bg-amber-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300"
                    >
                      <ArrowRight className="w-4 h-4 text-white" />
                    </motion.div>
                  </div>

                  {/* Name */}
                  <div className="px-1">
                    <h3 className="font-serif text-xl font-semibold text-neutral-900 group-hover:text-amber-800 transition-colors duration-200 mb-1">
                      {collection.name}
                    </h3>
                    <span className="text-sm text-neutral-500 font-medium group-hover:text-amber-700 transition-colors duration-200 flex items-center gap-1">
                      Explore
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Mobile scroll hint */}
      <div className="text-center mt-6 lg:hidden">
        <p className="text-xs text-neutral-400 font-medium">← Swipe to explore collections →</p>
      </div>

      {/* Bottom CTA */}
      <div className="container-custom mt-12 text-center">
        <Reveal>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-3 border-2 border-neutral-900 text-neutral-900 font-semibold rounded-full hover:bg-neutral-900 hover:text-white transition-all duration-300 hover:scale-105"
          >
            View All Collections
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
