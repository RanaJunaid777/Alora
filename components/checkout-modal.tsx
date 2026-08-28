"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useSession, signIn } from "next-auth/react"
import { useCart } from "@/context/cart-context"
import Image from "next/image"
import {
  X,
  CheckCircle,
  Truck,
  MessageCircle,
  ShieldCheck,
  CreditCard,
  MapPin,
  Phone,
  User,
  Loader2,
} from "lucide-react"

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { data: session } = useSession()
  const { cart, formattedTotalPrice, clearCart, setIsCartOpen } = useCart()

  const [customerName, setCustomerName] = useState(session?.user?.name || "")
  const [customerEmail, setCustomerEmail] = useState(session?.user?.email || "")
  const [customerPhone, setCustomerPhone] = useState("")
  const [address, setAddress] = useState("")
  const [city, setCity] = useState("Karachi")
  const [paymentMethod, setPaymentMethod] = useState<
    "Bank Transfer" | "JazzCash / EasyPaisa"
  >("Bank Transfer")
  const [notes, setNotes] = useState("")

  const [submitting, setSubmitting] = useState(false)
  const [orderSuccess, setOrderSuccess] = useState<any>(null)
  const [error, setError] = useState("")

  if (!isOpen) return null

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!customerName || !customerPhone || !address) {
      setError("Please fill in your name, phone number, and delivery address.")
      return
    }

    setSubmitting(true)
    setError("")

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail: customerEmail || session?.user?.email || "guest@alora.pk",
          customerPhone,
          address,
          city,
          notes,
          paymentMethod,
          items: cart.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
          })),
          totalAmount: formattedTotalPrice,
        }),
      })

      const data = await res.json()
      if (data.success) {
        setOrderSuccess(data.order)
        clearCart()
        setIsCartOpen(false)
      } else {
        throw new Error(data.error || "Failed to place order")
      }
    } catch (err: any) {
      setError(err.message || "An error occurred while placing your order")
    } finally {
      setSubmitting(false)
    }
  }

  const handleWhatsAppNotify = () => {
    if (!orderSuccess) return
    const text = `*Order Confirmed - Alora.pk*%0A*Order ID:* ${orderSuccess.id}%0A*Customer:* ${orderSuccess.customerName}%0A*Phone:* ${orderSuccess.customerPhone}%0A*Delivery City:* ${orderSuccess.city}%0A*Total:* ${orderSuccess.totalAmount}%0A*Payment Method:* ${orderSuccess.paymentMethod}%0A%0APlease confirm tracking details.`
    window.open(`https://wa.me/?text=${text}`, "_blank")
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal Box */}
        <motion.div
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden z-10 max-h-[90vh] flex flex-col"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          {/* Header */}
          <div className="p-5 px-6 border-b border-neutral-100 flex items-center justify-between bg-[#F7F4EF]/70">
            <div className="flex items-center gap-2">
              <Truck size={20} className="text-amber-800" />
              <h2 className="text-lg font-bold text-neutral-900">
                {orderSuccess ? "Order Confirmed!" : "Checkout & Place Order"}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-neutral-100 rounded-full transition text-neutral-500 hover:text-neutral-900"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {orderSuccess ? (
              /* Success Screen */
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={36} />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-1">
                  Thank You, {orderSuccess.customerName}!
                </h3>
                <p className="text-sm text-neutral-600 mb-6">
                  Your gift box order has been placed successfully.
                </p>

                <div className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200 max-w-md mx-auto text-left space-y-3 mb-6">
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-500">Order ID:</span>
                    <span className="font-mono font-bold text-neutral-900">{orderSuccess.id}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-500">Total Amount:</span>
                    <span className="font-bold text-[#855C08]">{orderSuccess.totalAmount}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-500">Payment Method:</span>
                    <span className="font-medium text-neutral-800">{orderSuccess.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-500">Delivery Address:</span>
                    <span className="font-medium text-neutral-800 text-right max-w-[200px] truncate">
                      {orderSuccess.address}, {orderSuccess.city}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-neutral-200 text-xs text-amber-900 bg-amber-50/80 -mx-5 -mb-5 p-4 rounded-b-2xl">
                    <p className="font-bold mb-1">
                      {orderSuccess.paymentMethod === "Bank Transfer"
                        ? "Next Step: Bank Transfer (IBFT)"
                        : "Next Step: JazzCash / EasyPaisa Transfer"}
                    </p>
                    <p className="text-[11px] text-amber-800 leading-relaxed">
                      Please transfer <strong>{orderSuccess.totalAmount}</strong> via {orderSuccess.paymentMethod} and tap below to share your transaction receipt screenshot on WhatsApp.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  <button
                    onClick={handleWhatsAppNotify}
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold py-3 px-6 rounded-xl shadow transition text-sm"
                  >
                    <MessageCircle size={18} /> Confirm on WhatsApp
                  </button>
                  <button
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-bold py-3 px-6 rounded-xl transition text-sm"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            ) : (
              /* Checkout Form */
              <div className="space-y-6">
                {/* Google Sign In Banner if not logged in */}
                {!session ? (
                  <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-amber-950">Have a Google Account?</h4>
                      <p className="text-xs text-amber-800 mt-0.5">
                        Sign in with Google to pre-fill your details and save your order.
                      </p>
                    </div>
                    <button
                      onClick={() => signIn("google")}
                      type="button"
                      className="flex-shrink-0 inline-flex items-center gap-2 bg-white hover:bg-neutral-50 text-neutral-800 font-semibold text-xs py-2.5 px-4 rounded-xl border border-neutral-300 shadow-sm transition"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        />
                      </svg>
                      Sign In with Google
                    </button>
                  </div>
                ) : (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                      {session.user?.name?.[0] || "U"}
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-emerald-950">
                        Signed in as {session.user?.name}
                      </p>
                      <p className="text-emerald-700">{session.user?.email}</p>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                    {error}
                  </div>
                )}

                <form onSubmit={handlePlaceOrder} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User
                          size={16}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
                        />
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full pl-10 pr-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-700 outline-none"
                          required
                        />
                      </div>
                    </div>

                    {/* Phone / WhatsApp */}
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                        WhatsApp / Phone *
                      </label>
                      <div className="relative">
                        <Phone
                          size={16}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
                        />
                        <input
                          type="tel"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="e.g. 03001234567"
                          className="w-full pl-10 pr-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-700 outline-none"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Delivery Address */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                      Delivery Address *
                    </label>
                    <div className="relative">
                      <MapPin
                        size={16}
                        className="absolute left-3.5 top-3 text-neutral-400"
                      />
                      <textarea
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House / Apartment #, Street, Area..."
                        rows={2}
                        className="w-full pl-10 pr-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-700 outline-none"
                        required
                      />
                    </div>
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                      City in Pakistan *
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-700 outline-none"
                    >
                      <option value="Karachi">Karachi</option>
                      <option value="Lahore">Lahore</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Multan">Multan</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Quetta">Quetta</option>
                      <option value="Sialkot">Sialkot</option>
                      <option value="Gujranwala">Gujranwala</option>
                      <option value="Other">Other City</option>
                    </select>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase mb-2">
                      Payment Method *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        {
                          id: "Bank Transfer",
                          title: "Bank Transfer",
                          desc: "Direct Online / IBFT transfer",
                          badge: "Instant / IBFT",
                        },
                        {
                          id: "JazzCash / EasyPaisa",
                          title: "JazzCash / EasyPaisa",
                          desc: "Mobile wallet transfer",
                          badge: "Quick Pay",
                        },
                      ].map((method) => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id as any)}
                          className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-between ${
                            paymentMethod === method.id
                              ? "border-amber-800 bg-amber-50/70 ring-1 ring-amber-700 shadow-sm"
                              : "border-neutral-200 bg-neutral-50/70 hover:bg-neutral-100 text-neutral-700"
                          }`}
                        >
                          <div className="flex items-center justify-between w-full mb-1">
                            <span className="font-bold text-xs text-neutral-900">{method.title}</span>
                            <span className="text-[10px] font-semibold bg-amber-100/90 text-amber-900 px-2 py-0.5 rounded-full">
                              {method.badge}
                            </span>
                          </div>
                          <span className="text-[11px] text-neutral-500">{method.desc}</span>
                        </button>
                      ))}
                    </div>

                    {/* Payment Instruction Banner */}
                    <div className="mt-3 p-3 bg-amber-50/80 rounded-xl border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2.5">
                      <CreditCard size={16} className="text-amber-800 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold mb-0.5">
                          {paymentMethod === "Bank Transfer"
                            ? "Bank Transfer (IBFT) Information"
                            : "JazzCash / EasyPaisa Information"}
                        </p>
                        <p className="text-[11px] text-amber-800/90 leading-relaxed">
                          {paymentMethod === "Bank Transfer"
                            ? "After clicking 'Confirm & Place Order', you will receive our Bank Account details & WhatsApp confirmation link to share your transfer receipt."
                            : "After clicking 'Confirm & Place Order', you will receive our JazzCash & EasyPaisa numbers to share your transaction receipt on WhatsApp."}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Order Summary & Submit */}
                  <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-neutral-500 block">Total Amount</span>
                      <span className="text-xl font-black text-[#855C08]">
                        {formattedTotalPrice}
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-8 py-3.5 bg-[#855C08] hover:bg-[#6e4b06] text-white font-bold text-sm rounded-xl shadow-lg transition duration-200 flex items-center gap-2 disabled:opacity-50"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="animate-spin" size={16} /> Placing Order...
                        </>
                      ) : (
                        "Confirm & Place Order"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
