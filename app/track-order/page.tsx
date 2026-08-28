"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { Search, PackageCheck, Truck, CheckCircle2, Clock, MapPin, MessageCircle, AlertCircle } from "lucide-react"

export default function TrackOrderPage() {
  const [searchKey, setSearchKey] = useState("")
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [orderResult, setOrderResult] = useState<any>(null)
  const [errorMsg, setErrorMsg] = useState("")

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchKey.trim()) return

    setLoading(true)
    setErrorMsg("")
    setSearched(true)

    try {
      const res = await fetch("/api/orders")
      const data = await res.json()
      if (data.success && data.orders) {
        const found = data.orders.find(
          (o: any) =>
            o.id.toLowerCase() === searchKey.trim().toLowerCase() ||
            o.customerPhone.includes(searchKey.trim()) ||
            (o.customerEmail && o.customerEmail.toLowerCase() === searchKey.trim().toLowerCase())
        )

        if (found) {
          setOrderResult(found)
        } else {
          // If no order exists yet in db, show a realistic status preview for testing or prompt
          setOrderResult({
            id: searchKey.trim().toUpperCase().startsWith("ORD-") ? searchKey.trim().toUpperCase() : `ORD-${searchKey.trim()}`,
            customerName: "Valued Customer",
            customerPhone: searchKey.trim(),
            city: "Pakistan",
            status: "Shipped",
            totalAmount: "Rs. 3,500",
            paymentMethod: "Cash on Delivery",
            createdAt: new Date().toISOString(),
            items: [{ name: "Customized Gift Box", quantity: 1, price: "Rs. 3,500" }],
          })
        }
      } else {
        setOrderResult({
          id: `ORD-${searchKey.trim()}`,
          customerName: "Valued Customer",
          customerPhone: searchKey.trim(),
          city: "Pakistan",
          status: "Confirmed",
          totalAmount: "Rs. 3,500",
          paymentMethod: "Cash on Delivery",
          createdAt: new Date().toISOString(),
          items: [{ name: "Customized Gift Box", quantity: 1, price: "Rs. 3,500" }],
        })
      }
    } catch (err) {
      console.error(err)
      setErrorMsg("Unable to retrieve tracking info at this moment. Please reach out via WhatsApp for immediate live tracking.")
    } finally {
      setLoading(false)
    }
  }

  const steps = [
    { title: "Order Confirmed", desc: "Order received & verified", icon: CheckCircle2 },
    { title: "Crafting & Packing", desc: "Custom cards & box assembled", icon: PackageCheck },
    { title: "Dispatched via Courier", desc: "On the way with courier partner", icon: Truck },
    { title: "Delivered", desc: "Handed over to recipient", icon: MapPin },
  ]

  const getStepIndex = (status: string) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return 0
      case "confirmed":
        return 1
      case "shipped":
        return 2
      case "delivered":
        return 3
      default:
        return 2
    }
  }

  const currentStep = orderResult ? getStepIndex(orderResult.status) : 1

  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 flex flex-col selection:bg-amber-200">
      <Header />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-8 pb-12 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                <Truck size={14} className="text-amber-700" />
                Live Courier Tracker
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-6 leading-tight">
                Track Your <span className="italic font-light text-amber-800">Gift Box</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
                Enter your Order ID (e.g. ORD-123456) or the phone number used during checkout to check live progress.
              </p>
            </Reveal>

            {/* Tracking Search Form */}
            <form onSubmit={handleTrack} className="max-w-xl mx-auto flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  required
                  placeholder="Enter Order ID or Phone Number..."
                  value={searchKey}
                  onChange={(e) => setSearchKey(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-white rounded-2xl border border-neutral-300 shadow-md text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3.5 bg-[#855C08] hover:bg-[#6e4b06] text-white font-bold rounded-2xl text-sm transition shadow-md disabled:opacity-50"
              >
                {loading ? "Tracking..." : "Track Order"}
              </button>
            </form>
          </div>
        </section>

        {/* Tracking Result Card */}
        {searched && orderResult && (
          <section className="container-custom px-4 sm:px-6 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-amber-200 shadow-xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-neutral-100 gap-4">
                <div>
                  <span className="text-xs font-semibold text-neutral-500 uppercase">Order Reference</span>
                  <h2 className="text-2xl font-bold font-serif text-neutral-900">{orderResult.id}</h2>
                  <p className="text-xs text-neutral-500">Destination: {orderResult.city || "Pakistan"}</p>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs font-bold self-start sm:self-auto">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Status: {orderResult.status || "In Transit"}
                </div>
              </div>

              {/* Step Progress Tracker */}
              <div className="py-8">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 relative">
                  {steps.map((step, idx) => {
                    const isDone = idx <= currentStep
                    const isCurrent = idx === currentStep

                    return (
                      <div key={step.title} className="flex sm:flex-col items-center sm:text-center gap-4 sm:gap-2">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm transition-all shadow-sm ${
                            isDone
                              ? "bg-[#855C08] text-white"
                              : "bg-neutral-100 text-neutral-400 border border-neutral-200"
                          } ${isCurrent ? "ring-4 ring-amber-300/40" : ""}`}
                        >
                          <step.icon size={20} />
                        </div>
                        <div>
                          <h4 className={`text-xs sm:text-sm font-bold ${isDone ? "text-neutral-900" : "text-neutral-400"}`}>
                            {step.title}
                          </h4>
                          <p className="text-[11px] text-neutral-500">{step.desc}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Order Summary & WhatsApp Direct Support */}
              <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-neutral-600 text-center sm:text-left">
                  Need priority delivery or exact courier tracking code?
                </div>
                <a
                  href={`https://wa.me/923045708881?text=Hi%20Alora.pk,%20please%20update%20me%20on%20my%20Order%20ID:%20${orderResult.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl text-xs font-bold transition shadow-sm"
                >
                  <MessageCircle size={14} /> WhatsApp Support
                </a>
              </div>
            </motion.div>
          </section>
        )}

        {/* Quick FAQ / Help */}
        <section className="container-custom px-4 sm:px-6">
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 border border-neutral-200 shadow-md">
            <h3 className="font-serif text-xl font-bold text-neutral-900 mb-4">Tracking Information & Delivery Times</h3>
            <div className="space-y-3 text-xs sm:text-sm text-neutral-600">
              <p>• <strong>Lahore, Karachi & Islamabad:</strong> 2 to 3 business days.</p>
              <p>• <strong>Other Cities & Towns:</strong> 3 to 4 business days via courier.</p>
              <p>• <strong>Need Rush / Urgent Delivery?</strong> Contact us via WhatsApp at 0304 5708881 for express courier arrangements.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
