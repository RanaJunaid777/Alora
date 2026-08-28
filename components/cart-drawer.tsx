"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useCart } from "@/context/cart-context"
import Image from "next/image"
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, MessageCircle } from "lucide-react"
import { useState } from "react"
import { CheckoutModal } from "./checkout-modal"

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    formattedTotalPrice,
  } = useCart()

  const [notes, setNotes] = useState("")
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return

    let text = `*New Order Request - Alora.pk*%0A%0A`
    cart.forEach((item, index) => {
      text += `${index + 1}. *${item.name}* x ${item.quantity} - ${item.price}%0A`
    })
    text += `%0A*Total Amount:* ${formattedTotalPrice}%0A`
    if (notes) {
      text += `*Special Note/Customization:* ${encodeURIComponent(notes)}%0A`
    }
    text += `%0APlease confirm my order availability and delivery details.`

    window.open(`https://wa.me/?text=${text}`, "_blank")
  }

  return (
    <>
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
            />

            {/* Drawer Panel */}
            <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                className="w-screen max-w-md bg-white shadow-2xl flex flex-col"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                {/* Header */}
                <div className="p-6 border-b border-neutral-100 flex items-center justify-between bg-[#F7F4EF]/50">
                  <div className="flex items-center gap-2">
                    <ShoppingBag size={20} className="text-amber-800" />
                    <h2 className="text-lg font-bold text-neutral-900">Your Gift Bag</h2>
                    <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2 py-0.5 rounded-full">
                      {totalItems}
                    </span>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-2 hover:bg-neutral-100 rounded-full transition text-neutral-500 hover:text-neutral-900"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center text-neutral-500 py-12">
                      <div className="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center text-amber-800 mb-4">
                        <ShoppingBag size={30} />
                      </div>
                      <h3 className="text-lg font-bold text-neutral-900 mb-1">Your bag is empty</h3>
                      <p className="text-xs text-neutral-500 max-w-xs mb-6">
                        Explore our handcrafted gift boxes and add your favorite box to begin.
                      </p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="px-6 py-2.5 bg-[#855C08] text-white text-xs font-bold rounded-full hover:bg-[#6e4b06] transition"
                      >
                        Browse Gift Boxes
                      </button>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 p-3.5 bg-neutral-50/80 rounded-2xl border border-neutral-100 group"
                      >
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-neutral-200 flex-shrink-0">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between">
                              <h4 className="font-semibold text-sm text-neutral-900 line-clamp-1">
                                {item.name}
                              </h4>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-neutral-400 hover:text-red-600 transition p-1"
                                title="Remove item"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                            <p className="text-xs font-bold text-[#855C08] mt-0.5">{item.price}</p>
                          </div>

                          {/* Quantity controls */}
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center border border-neutral-200 bg-white rounded-lg overflow-hidden">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-1.5 hover:bg-neutral-100 text-neutral-600 transition"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="px-2.5 text-xs font-bold text-neutral-900">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-1.5 hover:bg-neutral-100 text-neutral-600 transition"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer / Checkout */}
                {cart.length > 0 && (
                  <div className="p-6 border-t border-neutral-200 bg-white space-y-4">
                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-600 uppercase mb-1">
                        Add Custom Note / Instructions
                      </label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Birthday message to write inside the card..."
                        rows={2}
                        className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs outline-none focus:ring-1 focus:ring-amber-700"
                      />
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-neutral-100">
                      <div className="flex justify-between text-xs text-neutral-600">
                        <span>Subtotal</span>
                        <span>{formattedTotalPrice}</span>
                      </div>
                      <div className="flex justify-between text-xs text-neutral-600">
                        <span>Delivery (Pakistan)</span>
                        <span className="text-emerald-600 font-semibold">Calculated at checkout</span>
                      </div>
                      <div className="flex justify-between text-base font-bold text-neutral-900 pt-2 border-t border-neutral-100">
                        <span>Total</span>
                        <span className="text-[#855C08]">{formattedTotalPrice}</span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <button
                        onClick={() => setIsCheckoutOpen(true)}
                        className="w-full bg-[#855C08] hover:bg-[#6e4b06] text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition text-sm shadow-md"
                      >
                        Proceed to Checkout <ArrowRight size={16} />
                      </button>

                      <button
                        onClick={handleWhatsAppCheckout}
                        className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition text-xs"
                      >
                        <MessageCircle size={16} />
                        Or Order via WhatsApp
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </>
  )
}
