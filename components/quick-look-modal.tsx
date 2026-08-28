"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, ShoppingBag, Plus, Minus, Sparkles } from "lucide-react"
import { BlurPanel } from "./blur-panel"
import { useCart } from "@/context/cart-context"

interface QuickLookModalProps {
  product: any
  isOpen: boolean
  onClose: () => void
}

export function QuickLookModal({ product, isOpen, onClose }: QuickLookModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedSwatch, setSelectedSwatch] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

  if (!product) return null

  const quickLookImages = product.quickLookImages || [product.image || "/placeholder.svg"]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % quickLookImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + quickLookImages.length) % quickLookImages.length)
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-hidden rounded-3xl"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <BlurPanel className="bg-white/95 backdrop-blur-xl border border-white/40 shadow-2xl">
              <div className="relative">
                {/* Close Button top-right */}
                <button
                  className="absolute top-4 right-4 z-20 p-2 hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900 rounded-full transition-colors"
                  onClick={onClose}
                  aria-label="Close modal"
                >
                  <X size={22} />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 sm:p-8">
                  {/* Media Gallery */}
                  <div className="relative">
                    <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-neutral-100 border border-neutral-100 shadow-inner">
                      <Image
                        src={quickLookImages[currentImageIndex] || "/placeholder.svg"}
                        alt={`${product.name} - Image ${currentImageIndex + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />

                      {/* Navigation Arrows */}
                      {quickLookImages.length > 1 && (
                        <>
                          <button
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2.5 rounded-full hover:bg-white shadow-md transition-all active:scale-95"
                            onClick={prevImage}
                          >
                            <ChevronLeft size={18} />
                          </button>
                          <button
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2.5 rounded-full hover:bg-white shadow-md transition-all active:scale-95"
                            onClick={nextImage}
                          >
                            <ChevronRight size={18} />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Image Thumbnails */}
                    {quickLookImages.length > 1 && (
                      <div className="flex gap-2.5 overflow-x-auto pb-1">
                        {quickLookImages.map((image: string, index: number) => (
                          <button
                            key={index}
                            className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all duration-200 flex-shrink-0 ${
                              currentImageIndex === index
                                ? "border-[#16271c] scale-105 shadow-sm"
                                : "border-neutral-200 opacity-70 hover:opacity-100"
                            }`}
                            onClick={() => setCurrentImageIndex(index)}
                          >
                            <Image
                              src={image || "/placeholder.svg"}
                              alt={`${product.name} thumbnail ${index + 1}`}
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="mb-4 pr-8">
                        {product.badge && (
                          <span className="bg-[#f4efe6] text-[#704d05] text-xs font-bold px-3 py-1 rounded-full mb-2 inline-flex items-center gap-1 border border-[#dfd5c4]">
                            <Sparkles size={12} />
                            {product.badge}
                          </span>
                        )}
                        <h2 className="text-2xl lg:text-3xl font-bold text-neutral-900 mb-1">
                          {product.name}
                        </h2>
                        <p className="text-sm text-neutral-500">
                          {Array.isArray(product.materials)
                            ? product.materials.join(" • ")
                            : product.materials}
                        </p>
                      </div>

                      <div className="space-y-4 my-4">
                        {/* Price */}
                        <div className="text-3xl font-black text-[#855C08]">{product.price}</div>

                        {/* Description */}
                        {product.description && (
                          <p className="text-sm text-neutral-600 leading-relaxed">
                            {product.description}
                          </p>
                        )}

                        {/* Swatches */}
                        {product.swatches && product.swatches.length > 0 && (
                          <div>
                            <h4 className="text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                              Select Box Color
                            </h4>
                            <div className="flex gap-2">
                              {product.swatches.map((swatch: any, idx: number) => (
                                <button
                                  key={idx}
                                  onClick={() => setSelectedSwatch(idx)}
                                  className={`w-7 h-7 rounded-full border-2 transition-all duration-200 ${
                                    selectedSwatch === idx
                                      ? "border-[#16271c] scale-110 shadow"
                                      : "border-neutral-300 opacity-70 hover:opacity-100"
                                  }`}
                                  style={{ backgroundColor: swatch.color }}
                                  title={swatch.name}
                                />
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Dimensions */}
                        {product.dimensions && (
                          <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100 text-xs text-neutral-600">
                            <span className="font-bold text-neutral-800 uppercase tracking-wider block mb-0.5">
                              Specifications
                            </span>
                            {product.dimensions}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Quantity and Add to Bag */}
                    <div className="pt-4 border-t border-neutral-100 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-neutral-700 uppercase">Quantity</span>
                        <div className="flex items-center border border-neutral-300 bg-white rounded-xl overflow-hidden">
                          <button
                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                            className="p-2.5 hover:bg-neutral-100 text-neutral-600 transition"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-4 text-sm font-bold text-neutral-900">{quantity}</span>
                          <button
                            onClick={() => setQuantity((q) => q + 1)}
                            className="p-2.5 hover:bg-neutral-100 text-neutral-600 transition"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      <motion.button
                        onClick={handleAddToCart}
                        className="w-full bg-[#16271c] hover:bg-[#855C08] text-white py-3.5 rounded-2xl font-bold text-base shadow-md transition duration-300 flex items-center justify-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <ShoppingBag size={18} />
                        Add to Bag • {product.price}
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </BlurPanel>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


