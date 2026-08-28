"use client"
import { motion } from "framer-motion"
import Image from "next/image"
import { Instagram, Facebook, ArrowUpRight, MapPin, Mail } from "lucide-react"

function XIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Shop: [
      { name: "Birthday Boxes", href: "/shop?category=birthday" },
      { name: "Anniversary Surprises", href: "/shop?category=anniversary" },
      { name: "Corporate Gifts", href: "/shop?category=corporate" },
      { name: "Custom Boxes", href: "/custom-requests" },
      { name: "Add-ons & Cards", href: "/shop?category=addons" },
    ],
    Company: [
      { name: "About Us", href: "/about" },
      { name: "Our Process", href: "/our-process" },
      { name: "Testimonials", href: "/testimonials" },
      { name: "FAQs", href: "/faqs" },
      { name: "Blog", href: "/blog" },
    ],
    Support: [
      { name: "Contact Us", href: "/contact" },
      { name: "Track Order", href: "/track-order" },
      { name: "Shipping Policy", href: "/shipping" },
      { name: "Refund Policy", href: "/refund-policy" },
      { name: "Terms & Conditions", href: "/terms" },
      { name: "Privacy Policy", href: "/privacy-policy" },
    ],
  }

  const socialLinks = [
    { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/alora_.pk?igsi=MXc1YWV2N21hcnc2ZA==" },
    { name: "X", icon: XIcon, href: "https://x.com" },
    { name: "Facebook", icon: Facebook, href: "https://www.facebook.com" },
  ]

  return (
    <footer className="bg-neutral-950 text-white relative overflow-hidden border-t border-neutral-800 pt-12">
      {/* Decorative gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-amber-900/10 blur-3xl pointer-events-none" />

      {/* Increased top padding for breathing space */}
      <div className="container-custom pt-16 pb-16 lg:pt-20 lg:pb-20 relative z-10">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 mb-14">
          {/* Brand Column */}
          <div className="lg:col-span-4 lg:pr-10 lg:border-r lg:border-white/10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-amber-500/40 shadow-sm bg-[#16271c]">
                  <Image
                    src="/logo.png"
                    alt="Alora Gift Shop Logo"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-white uppercase tracking-wider leading-none">
                    ALORA<span className="text-amber-500">.PK</span>
                  </span>
                  <span className="text-[10px] uppercase font-semibold tracking-widest text-amber-300/80 mt-1">
                    Gift Shop
                  </span>
                </div>
              </div>
              <p className="text-neutral-400 mb-6 leading-relaxed text-sm">
                Handcrafted with love, customized for your moments. We create beautiful gift boxes
                for Birthdays, Anniversaries, and every special event across Pakistan.
              </p>

              {/* Contact info */}
              <div className="space-y-2.5 mb-6">
                <div className="flex items-center gap-2 text-neutral-400 text-sm">
                  <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>Pakistan — Nationwide Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-400 text-sm">
                  <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>hello@alora.pk</span>
                </div>
              </div>

              {/* Social links with 𝕏 logo */}
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-neutral-400 hover:text-white hover:bg-amber-600 hover:border-amber-600 transition-all duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    title={social.name}
                  >
                    <social.icon size={16} />
                    <span className="sr-only">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Links Columns with Divider Lines */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              {/* Shop Column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="pb-8 sm:pb-0 sm:px-8 lg:px-10"
              >
                <h4 className="font-semibold text-white mb-5 text-sm tracking-widest uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Shop
                </h4>
                <ul className="space-y-3">
                  {footerLinks.Shop.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-neutral-400 hover:text-amber-300 transition-colors duration-200 group flex items-center text-sm"
                      >
                        {link.name}
                        <ArrowUpRight
                          size={12}
                          className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Company Column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="py-8 sm:py-0 sm:px-8 lg:px-10"
              >
                <h4 className="font-semibold text-white mb-5 text-sm tracking-widest uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Company
                </h4>
                <ul className="space-y-3">
                  {footerLinks.Company.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-neutral-400 hover:text-amber-300 transition-colors duration-200 group flex items-center text-sm"
                      >
                        {link.name}
                        <ArrowUpRight
                          size={12}
                          className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Support Column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="pt-8 sm:pt-0 sm:pl-8 lg:pl-10"
              >
                <h4 className="font-semibold text-white mb-5 text-sm tracking-widest uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Support
                </h4>
                <ul className="space-y-3">
                  {footerLinks.Support.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-neutral-400 hover:text-amber-300 transition-colors duration-200 group flex items-center text-sm"
                      >
                        {link.name}
                        <ArrowUpRight
                          size={12}
                          className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-neutral-500">
            &copy; {currentYear} Alora.pk. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-neutral-500">
            <a href="/privacy-policy" className="hover:text-neutral-300 transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-neutral-300 transition-colors">
              Terms of Service
            </a>
            <a href="/cookies" className="hover:text-neutral-300 transition-colors">
              Cookies
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
