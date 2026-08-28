"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LuxuryGiftBox3D } from "@/components/three/luxury-gift-box-3d"
import { useCart } from "@/context/cart-context"
import { toast } from "sonner"
import {
  Rotate3d,
  Palette,
  Type,
  Layers,
  Sparkles,
  ShoppingBag,
  Check,
  Gift,
  ShieldCheck,
  Package,
} from "lucide-react"

const BOX_FINISHES = [
  { id: "emerald", name: "Royal Emerald Velvet", hex: "#163829", desc: "Rich deep forest green velvet texture" },
  { id: "onyx", name: "Midnight Onyx", hex: "#181818", desc: "Ultra-sleek matte noir finish" },
  { id: "ruby", name: "Ruby Wine Velvet", hex: "#4d0e1b", desc: "Warm burgundy romantic finish" },
  { id: "gold", name: "Imperial Gold", hex: "#b8860b", desc: "Lustrous metallic gilded finish" },
  { id: "blush", name: "Blush Champagne", hex: "#9c4a5c", desc: "Delicate soft rose gold velvet" },
  { id: "kraft", name: "Artisanal Kraft Linen", hex: "#7a532d", desc: "Earthy organic textured craft paper" },
]

const RIBBON_STYLES = [
  { id: "gold", name: "Imperial Gold Satin", hex: "#e6b447" },
  { id: "champagne", name: "Champagne Silk", hex: "#fae8c8" },
  { id: "silver", name: "Sterling Silver", hex: "#e2e8f0" },
  { id: "burgundy", name: "Deep Burgundy", hex: "#800020" },
  { id: "white", name: "Pearl White", hex: "#ffffff" },
]

const BOX_SIZES = [
  {
    id: "petite",
    name: "Petite Luxe Box",
    price: 4500,
    priceFormatted: "Rs 4,500",
    dim: "18 x 18 x 10 cm",
    capacity: "Fits 3-4 delicate items (perfume, candle, card)",
  },
  {
    id: "signature",
    name: "Signature Hamper",
    price: 7800,
    priceFormatted: "Rs 7,800",
    dim: "26 x 26 x 14 cm",
    capacity: "Fits 6-8 luxury items + personalized keepsake",
    popular: true,
  },
  {
    id: "grand",
    name: "Grand Royal Trunk",
    price: 12500,
    priceFormatted: "Rs 12,500",
    dim: "34 x 34 x 18 cm",
    capacity: "Fits full luxury celebration hamper & floral arrangement",
  },
]

export default function ThreeDStudioPage() {
  const { addToCart } = useCart()

  const [selectedFinish, setSelectedFinish] = useState(BOX_FINISHES[0])
  const [selectedRibbon, setSelectedRibbon] = useState(RIBBON_STYLES[0])
  const [selectedSize, setSelectedSize] = useState(BOX_SIZES[1])
  const [engravingText, setEngravingText] = useState("WITH LOVE")
  const [isLidOpen, setIsLidOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<"finish" | "ribbon" | "engraving" | "size">("finish")

  const handleAddCustomBox = () => {
    const customProduct = {
      id: `custom-3d-box-${Date.now()}`,
      name: `Custom 3D ${selectedSize.name} (${selectedFinish.name})`,
      price: selectedSize.priceFormatted,
      image: "/products/box-1.jpg",
      materials: [
        `${selectedFinish.name}`,
        `${selectedRibbon.name} Ribbon`,
        engravingText ? `Engraved: "${engravingText}"` : "Blank Lid",
      ],
      dimensions: selectedSize.dim,
    }

    addToCart(customProduct, 1)
    toast.success("Custom 3D Gift Box added to your bag!", {
      description: `${selectedSize.name} in ${selectedFinish.name} with ${selectedRibbon.name} ribbon.`,
    })
  }

  return (
    <main className="min-h-screen bg-[#0d0f12] text-white selection:bg-amber-400 selection:text-neutral-950">
      <Header />

      <div className="pt-28 pb-20 container-custom">
        {/* Studio Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            Real-Time 3D Workshop
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white mb-3">
            3D Gift Box <span className="italic font-light text-amber-300">Studio</span>
          </h1>
          <p className="text-neutral-400 text-sm sm:text-base font-light">
            Design and personalize your luxury bespoke gift box in full 360° 3D. Inspect velvet finishes, satin ribbons, and live gold foil engraving.
          </p>
        </div>

        {/* 3D Studio Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 3D Interactive Viewport (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full aspect-square max-h-[560px] rounded-3xl bg-gradient-to-b from-neutral-900/80 via-neutral-950 to-[#07090b] border border-white/10 shadow-[0_20px_70px_rgba(0,0,0,0.8)] p-6 overflow-hidden flex flex-col justify-between">
              {/* Studio Info Watermark Top */}
              <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center">
                    <Rotate3d className="w-4 h-4 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white tracking-wide">360° Studio Renderer</h3>
                    <p className="text-[10px] text-amber-200/70">{selectedSize.name}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-lg font-black text-amber-300">
                    {selectedSize.priceFormatted}
                  </span>
                  <p className="text-[10px] text-neutral-400">{selectedSize.dim}</p>
                </div>
              </div>

              {/* 3D Canvas Box */}
              <div className="relative w-full h-[360px] sm:h-[420px]">
                <LuxuryGiftBox3D
                  boxColor={selectedFinish.hex}
                  ribbonColor={selectedRibbon.hex}
                  engravedText={engravingText || "ALORA LUXURY"}
                  isOpen={isLidOpen}
                  onToggleOpen={(open) => setIsLidOpen(open)}
                  interactive={true}
                  autoRotate={false}
                  className="w-full h-full"
                />
              </div>

              {/* Help & Feature Badges Bottom */}
              <div className="flex items-center justify-between text-[11px] text-neutral-400 z-10 pt-2 border-t border-white/10">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Handcrafted Precision
                </span>
                <span className="flex items-center gap-1 text-amber-200">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Embossed Gold Foil Lid
                </span>
              </div>
            </div>

            {/* Quick Helper */}
            <p className="text-xs text-neutral-500 mt-3 flex items-center gap-2">
              <Rotate3d size={14} className="text-amber-400" />
              Click & drag anywhere on the 3D box to spin in 360°. Click "Open 3D Lid" to see inside.
            </p>
          </div>

          {/* Right Column: Customizer Controls (5 Cols) */}
          <div className="lg:col-span-5 bg-neutral-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
            {/* Step Navigation Tabs */}
            <div className="grid grid-cols-4 gap-1 p-1 bg-black/40 rounded-2xl border border-white/10 mb-6 text-xs font-semibold">
              <button
                onClick={() => setActiveTab("finish")}
                className={`py-2 px-1 rounded-xl transition flex flex-col items-center gap-1 ${
                  activeTab === "finish"
                    ? "bg-amber-500 text-neutral-950 font-bold shadow"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Palette size={14} />
                <span>1. Finish</span>
              </button>
              <button
                onClick={() => setActiveTab("ribbon")}
                className={`py-2 px-1 rounded-xl transition flex flex-col items-center gap-1 ${
                  activeTab === "ribbon"
                    ? "bg-amber-500 text-neutral-950 font-bold shadow"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Layers size={14} />
                <span>2. Ribbon</span>
              </button>
              <button
                onClick={() => setActiveTab("engraving")}
                className={`py-2 px-1 rounded-xl transition flex flex-col items-center gap-1 ${
                  activeTab === "engraving"
                    ? "bg-amber-500 text-neutral-950 font-bold shadow"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Type size={14} />
                <span>3. Engrave</span>
              </button>
              <button
                onClick={() => setActiveTab("size")}
                className={`py-2 px-1 rounded-xl transition flex flex-col items-center gap-1 ${
                  activeTab === "size"
                    ? "bg-amber-500 text-neutral-950 font-bold shadow"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Package size={14} />
                <span>4. Size</span>
              </button>
            </div>

            {/* Tab 1: Box Velvet Finish */}
            {activeTab === "finish" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white mb-1">Select Box Material & Color</h3>
                  <p className="text-xs text-neutral-400">
                    Hand-wrapped in premium heavyweight board and imported velvet/linen.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BOX_FINISHES.map((finish) => {
                    const isSelected = selectedFinish.id === finish.id
                    return (
                      <button
                        key={finish.id}
                        onClick={() => setSelectedFinish(finish)}
                        className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                          isSelected
                            ? "bg-amber-500/10 border-amber-400 shadow-md"
                            : "bg-black/20 border-white/10 hover:border-white/30"
                        }`}
                      >
                        <div
                          className="w-7 h-7 rounded-full border border-white/40 flex-shrink-0 mt-0.5 shadow-sm"
                          style={{ backgroundColor: finish.hex }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white truncate">{finish.name}</span>
                            {isSelected && <Check size={14} className="text-amber-400" />}
                          </div>
                          <p className="text-[10px] text-neutral-400 line-clamp-1 mt-0.5">{finish.desc}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* Tab 2: Ribbon Selection */}
            {activeTab === "ribbon" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white mb-1">Select Satin Ribbon Color</h3>
                  <p className="text-xs text-neutral-400">
                    Double-sided French satin ribbon hand-tied into a signature bow knot.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {RIBBON_STYLES.map((ribbon) => {
                    const isSelected = selectedRibbon.id === ribbon.id
                    return (
                      <button
                        key={ribbon.id}
                        onClick={() => setSelectedRibbon(ribbon)}
                        className={`w-full p-3 rounded-2xl border flex items-center justify-between transition-all ${
                          isSelected
                            ? "bg-amber-500/10 border-amber-400"
                            : "bg-black/20 border-white/10 hover:border-white/30"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-6 h-6 rounded-full border border-white/40 shadow-sm"
                            style={{ backgroundColor: ribbon.hex }}
                          />
                          <span className="text-xs font-bold text-white">{ribbon.name}</span>
                        </div>
                        {isSelected && <Check size={16} className="text-amber-400" />}
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* Tab 3: Custom Gold Foil Engraving */}
            {activeTab === "engraving" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white mb-1">Personalized Gold Foil Lid</h3>
                  <p className="text-xs text-neutral-400">
                    Your custom text is hot-stamped in metallic gold foil directly onto the top lid.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-300 uppercase tracking-wider mb-2">
                    Engraved Message (Live 3D Update)
                  </label>
                  <input
                    type="text"
                    maxLength={32}
                    value={engravingText}
                    onChange={(e) => setEngravingText(e.target.value)}
                    placeholder="e.g. SARAH & ALI, HAPPY BIRTHDAY"
                    className="w-full px-4 py-3 bg-black/40 border border-amber-400/40 focus:border-amber-400 rounded-2xl text-white font-serif tracking-wider text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/20"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-400 mt-1.5 px-1">
                    <span>Rendered live on 3D Box lid</span>
                    <span>{engravingText.length} / 32 chars</span>
                  </div>
                </div>

                <div className="p-3 bg-amber-400/10 border border-amber-400/30 rounded-2xl text-xs text-amber-200">
                  <span className="font-bold block mb-1">✦ Complimentary Gold Stamping</span>
                  Every custom box includes handcrafted foil embossing and a handwritten luxury wax-sealed card.
                </div>
              </motion.div>
            )}

            {/* Tab 4: Box Size */}
            {activeTab === "size" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white mb-1">Select Hamper Dimensions</h3>
                  <p className="text-xs text-neutral-400">
                    Choose the ideal capacity for your curated gift items.
                  </p>
                </div>

                <div className="space-y-3">
                  {BOX_SIZES.map((size) => {
                    const isSelected = selectedSize.id === size.id
                    return (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSize(size)}
                        className={`w-full p-3.5 rounded-2xl border text-left transition-all ${
                          isSelected
                            ? "bg-amber-500/15 border-amber-400 shadow-md"
                            : "bg-black/20 border-white/10 hover:border-white/30"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-white">{size.name}</span>
                            {size.popular && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-neutral-950">
                                Most Popular
                              </span>
                            )}
                          </div>
                          <span className="text-sm font-extrabold text-amber-300">
                            {size.priceFormatted}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-400">{size.capacity}</p>
                        <p className="text-[10px] text-amber-200/80 font-mono mt-1">{size.dim}</p>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* Order Summary & Add to Cart */}
            <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-neutral-400 block">Total Price</span>
                  <span className="text-2xl font-black text-amber-300">
                    {selectedSize.priceFormatted}
                  </span>
                </div>

                <div className="text-right text-xs text-neutral-400">
                  <span className="block font-bold text-white">{selectedFinish.name}</span>
                  <span className="block text-[11px]">{selectedRibbon.name} Ribbon</span>
                </div>
              </div>

              <motion.button
                onClick={handleAddCustomBox}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-300 text-neutral-950 rounded-2xl font-bold text-base shadow-[0_10px_35px_rgba(245,166,35,0.35)] transition flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} />
                <span>Add Custom 3D Box to Bag</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
