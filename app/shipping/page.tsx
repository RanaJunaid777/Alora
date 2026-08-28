"use client"

import React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { Truck, ShieldCheck, MapPin, Clock, PackageCheck, AlertCircle, MessageCircle } from "lucide-react"

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 flex flex-col selection:bg-amber-200">
      <Header />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-8 pb-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                <Truck size={14} className="text-amber-700" />
                Shipping & Delivery Guide
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-6 leading-tight">
                Nationwide <span className="italic font-light text-amber-800">Express Delivery</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg sm:text-xl text-neutral-600 max-w-3xl mx-auto font-normal leading-relaxed">
                We take extreme care in packing and dispatching our luxury gift boxes so they arrive on time, fresh, and beautifully intact.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Timeline & Delivery Cards */}
        <section className="container-custom px-4 sm:px-6 mb-16">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-3xl border border-neutral-200/80 shadow-md">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center mb-5">
                <MapPin size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">Major Metros</h3>
              <p className="text-xs text-amber-800 font-bold uppercase tracking-wider mb-3">Lahore • Karachi • Islamabad</p>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Estimated delivery within <strong>2 to 3 business days</strong>. Express same-day or next-day rush options available upon request.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-neutral-200/80 shadow-md">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center mb-5">
                <Clock size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">Other Cities</h3>
              <p className="text-xs text-amber-800 font-bold uppercase tracking-wider mb-3">200+ Cities & Towns Across Pakistan</p>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Estimated delivery within <strong>3 to 4 business days</strong> via verified express couriers with door-to-door tracking.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-neutral-200/80 shadow-md">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center mb-5">
                <PackageCheck size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">Protective Packing</h3>
              <p className="text-xs text-amber-800 font-bold uppercase tracking-wider mb-3">Fragile-Safe Packaging</p>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Double-cushioned with bubble cushioning and placed inside heavy outer cartons so chocolates and gifts stay intact.
              </p>
            </div>
          </div>
        </section>

        {/* Detailed Shipping Info */}
        <section className="container-custom px-4 sm:px-6 mb-16">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200/80 shadow-lg space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-neutral-900 mb-3">Shipping Charges</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                We offer competitive standard shipping rates across Pakistan (typically Rs. 250 - Rs. 350 depending on parcel weight and destination). Free shipping promotions are periodically available for qualifying orders.
              </p>
            </div>

            <div className="border-t border-neutral-100 pt-6">
              <h3 className="font-serif text-2xl font-bold text-neutral-900 mb-3">Tracking & Updates</h3>
              <p className="text-sm text-neutral-600 leading-relaxed mb-3">
                As soon as your gift box is handed over to our courier partner, you will receive an SMS and WhatsApp update with your live tracking number.
              </p>
              <a
                href="/track-order"
                className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 hover:text-amber-900"
              >
                Go to Order Tracker &rarr;
              </a>
            </div>

            <div className="border-t border-neutral-100 pt-6">
              <h3 className="font-serif text-2xl font-bold text-neutral-900 mb-3">Rush Orders for Specific Dates</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Need your gift delivered exactly on a birthday or anniversary morning? Please let us know in advance by contacting our concierge on WhatsApp (0304 5708881) and we will prioritize your dispatch schedule.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
