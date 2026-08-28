"use client"

import React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { Sparkles, Calendar, Clock, ArrowRight, BookOpen } from "lucide-react"
import Image from "next/image"

export default function BlogPage() {
  const posts = [
    {
      id: "birthday-gifting-guide",
      title: "10 Thoughtful Birthday Gift Ideas That Wow Your Loved Ones in 2026",
      excerpt: "Move away from ordinary generic presents. Discover how personalized photo keepsakes, teddy surprises, and luxury chocolates create unforgettable memories.",
      category: "Birthday Guides",
      date: "Aug 20, 2026",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "anniversary-surprises",
      title: "How to Plan the Ultimate Anniversary Gift Box with Personalized Touches",
      excerpt: "Make your partner feel cherished with a customized message in a bottle, romantic color schemes, and artisanal confections packed in satin ribbons.",
      category: "Anniversary Inspiration",
      date: "Aug 15, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "corporate-gifting-etiquette",
      title: "Corporate Gifting Etiquette: Elevate Client & Employee Appreciation",
      excerpt: "Why custom branded boxes build stronger client relationships, enhance employee morale, and set a premium standard for modern Pakistani enterprises.",
      category: "Corporate Insights",
      date: "Aug 10, 2026",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1512413914594-522f281e0186?q=80&w=600&auto=format&fit=crop",
    },
  ]

  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 flex flex-col selection:bg-amber-200">
      <Header />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-8 pb-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                <BookOpen size={14} className="text-amber-700" />
                The Gifting Journal
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-6 leading-tight">
                Inspiration, Guides & <span className="italic font-light text-amber-800">Gift Ideas</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto font-normal leading-relaxed">
                Discover expert gifting advice, styling inspirations, and thoughtful ideas to make every celebration truly remarkable.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="container-custom px-4 sm:px-6 mb-20">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 0.1}>
                <article className="bg-white rounded-3xl overflow-hidden border border-neutral-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full group">
                  <div>
                    <div className="relative h-48 w-full overflow-hidden bg-neutral-100">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-neutral-900 text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                        {post.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-neutral-500 mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} /> {post.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} /> {post.readTime}
                        </span>
                      </div>

                      <h3 className="font-serif text-lg font-bold text-neutral-900 mb-3 group-hover:text-amber-800 transition leading-snug">
                        {post.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0">
                    <a
                      href="/shop"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:text-amber-900 transition"
                    >
                      Shop Featured Boxes <ArrowRight size={13} />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Newsletter Hook */}
        <section className="container-custom px-4 sm:px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200 shadow-xl text-center">
            <Sparkles size={28} className="text-amber-700 mx-auto mb-3" />
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-900 mb-3">
              Never Miss a Celebration Idea
            </h3>
            <p className="text-neutral-600 text-sm max-w-md mx-auto mb-6">
              Subscribe to Alora Gifting Club for exclusive discounts, new box launches, and seasonal guides.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30"
              />
              <button
                type="button"
                className="px-6 py-3 bg-[#855C08] hover:bg-[#6e4b06] text-white text-xs font-bold rounded-xl transition shadow"
              >
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
