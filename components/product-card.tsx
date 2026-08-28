"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useRef, MouseEvent } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { useCart } from "@/context/cart-context"
import { ShoppingBag, Eye, Sparkles } from "lucide-react"

interface ProductCardProps {
  product: {
    id: string
    name: string
    price: string
    image: string
    badge?: "New" | "Back in stock" | "Limited" | "Best Seller" | "Custom"
    materials: string[]
    swatches?: { name: string; color: string }[]
    quickLookImages?: string[]
    dimensions?: string
  }
  onQuickLook: (product: any) => void
}

export function ProductCard({ product, onQuickLook }: ProductCardProps) {
  const { addToCart } = useCart()
  const cardRef = useRef<HTMLDivElement>(null)

  // 3D Motion Values
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  // Smooth springs for 3D rotation
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [10, -10]), {
    stiffness: 150,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), {
    stiffness: 150,
    damping: 20,
  })

  // Dynamic light reflection position
  const shineX = useTransform(mouseX, [0, 1], ["0%", "100%"])
  const shineY = useTransform(mouseY, [0, 1], ["0%", "100%"])

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <div className="perspective-1000">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative bg-white overflow-hidden rounded-[28px] border border-neutral-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-shadow duration-500 will-change-transform"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        {/* Badge with 3D Depth Elevation */}
        {product.badge && (
          <div className="absolute top-4 left-4 z-20 translate-z-30 pointer-events-none">
            <motion.span
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className={cn(
                "px-3 py-1 text-xs font-bold rounded-full backdrop-blur-md shadow-sm flex items-center gap-1",
                product.badge === "New" && "bg-[#eef5f0]/95 text-[#1b3d26] border border-[#cbe2d2]",
                product.badge === "Back in stock" && "bg-[#f0f4f8]/95 text-[#1e3a5f] border border-[#cfdbe8]",
                product.badge === "Limited" && "bg-[#f8f3eb]/95 text-[#734f18] border border-[#e5d8c3]",
                product.badge === "Best Seller" && "bg-[#faf0ef]/95 text-[#7a2a26] border border-[#f2d2cf]",
                product.badge === "Custom" && "bg-[#f5f0f8]/95 text-[#4e286e] border border-[#dfd0ec]",
              )}
            >
              <Sparkles className="w-3 h-3" />
              {product.badge}
            </motion.span>
          </div>
        )}

        {/* Quick Action Button top-right */}
        <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-z-40">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onQuickLook(product)
            }}
            className="p-3 bg-white/95 hover:bg-[#16271c] hover:text-white text-neutral-800 rounded-full shadow-md backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-95"
            title="Quick View"
          >
            <Eye size={16} />
          </button>
        </div>

        {/* Product Image with Hover Zoom */}
        <div
          className="relative overflow-hidden cursor-pointer"
          style={{ aspectRatio: "25/36" }}
          onClick={() => onQuickLook(product)}
        >
          <div className="relative w-full h-full">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            {/* Dynamic 3D Holographic / Metallic Sheen Follower */}
            <motion.div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle 280px at ${shineX} ${shineY}, rgba(245,222,179,0.22), transparent 70%)`,
              }}
            />

            {/* Glass Glare Sweep */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
          </div>
        </div>

        {/* Product Info & Add to Cart Overlay with 3D Depth */}
        <div className="absolute bottom-0 left-0 right-0 p-5 translate-z-20">
          <div className="absolute inset-0 backdrop-blur-md bg-gradient-to-t from-black/85 via-black/50 to-transparent" />
          <div className="relative z-10">
            <div className="mb-3">
              <h3 className="text-lg font-bold text-white mb-0.5 drop-shadow-sm line-clamp-1 group-hover:text-[#f5deb3] transition-colors">
                {product.name}
              </h3>
              <p className="text-xs text-neutral-300 line-clamp-1 mb-2">
                {Array.isArray(product.materials) ? product.materials.join(", ") : product.materials}
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-extrabold text-[#f5deb3] drop-shadow-sm">
                  {product.price}
                </span>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={(e) => {
                e.stopPropagation()
                addToCart(product, 1)
              }}
              className="w-full py-3 px-4 bg-[#16271c] hover:bg-[#855C08] text-white text-xs font-bold rounded-2xl shadow-[0_4px_16px_rgba(22,39,28,0.25)] hover:shadow-[0_6px_20px_rgba(133,92,8,0.35)] transition-all duration-300 flex items-center justify-center gap-2"
            >
              <ShoppingBag size={16} /> Add to Cart
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

