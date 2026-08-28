"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { useSession, signOut } from "next-auth/react"
import { useCart } from "@/context/cart-context"
import { ShieldCheck, User, LogOut, Menu, X, ArrowRight } from "lucide-react"
import { AuthModal } from "./auth-modal"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { data: session } = useSession()
  const { totalItems, setIsCartOpen } = useCart()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks: { name: string; href: string; badge?: string }[] = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/#featured-products" },
    { name: "Gallery", href: "/#materials" },
    { name: "Contact Us", href: "/contact" },
  ]

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          "backdrop-blur-md border-b border-white/[0.02]",
          isScrolled ? "bg-white/80 shadow-sm" : "bg-white/40",
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 lg:h-20 relative">
            {/* Logo with Image & Name */}
            <motion.div className="flex-shrink-0" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
              <a
                href="/"
                className="flex items-center gap-3 group"
                aria-label="Alora Gift Shop Home"
              >
                <div className="relative w-10 h-10 lg:w-12 lg:h-12 rounded-full overflow-hidden border-2 border-amber-500/40 shadow-sm group-hover:scale-105 group-hover:border-amber-500 transition-all duration-300 bg-[#16271c]">
                  <Image
                    src="/logo.png"
                    alt="Alora Gift Shop Logo"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg lg:text-xl font-black tracking-wider text-neutral-900 transition-colors uppercase leading-none">
                    ALORA<span className="text-amber-700">.PK</span>
                  </span>
                  <span className="text-[10px] uppercase font-semibold tracking-widest text-amber-800/80 mt-0.5">
                    Gift <span className="text-[#3A4235]">Shop</span>
                  </span>
                </div>
              </a>
            </motion.div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-neutral-800">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-amber-800 transition-colors inline-flex items-center gap-1.5"
                >
                  {link.name}
                  {link.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-black uppercase rounded-full bg-gradient-to-r from-amber-600 to-yellow-500 text-white shadow-sm">
                      {link.badge}
                    </span>
                  )}
                </a>
              ))}
              <a
                href="https://www.instagram.com/alora_.pk?igsi=MXc1YWV2N21hcnc2ZA=="
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 bg-[#855C08] text-white rounded-full hover:bg-[#6e4b06] transition-colors text-xs font-bold flex items-center gap-1.5"
              >
                <Image src="/instagram-icon.png" alt="Instagram" width={16} height={16} className="object-contain" />
                Instagram
              </a>
            </nav>

            {/* Right Action Icons & Mobile Hamburger */}
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Customer Account / Google Sign In */}
              {session?.user ? (
                <div className="flex items-center gap-2 bg-white/80 border border-neutral-200 py-1.5 px-3 rounded-full shadow-sm text-xs">
                  <div className="w-5 h-5 rounded-full bg-[#855C08] text-white flex items-center justify-center font-bold text-[10px]">
                    {session.user.name?.[0] || "U"}
                  </div>
                  <span className="hidden sm:inline font-bold text-neutral-800 max-w-[90px] truncate">
                    {session.user.name?.split(" ")[0]}
                  </span>
                  <button
                    onClick={() => signOut()}
                    className="text-neutral-400 hover:text-red-600 transition ml-1"
                    title="Sign Out"
                  >
                    <LogOut size={13} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white/90 hover:bg-white text-neutral-800 border border-neutral-300 rounded-full text-xs font-bold transition shadow-sm"
                >
                  <User size={13} className="text-amber-700" />
                  <span className="hidden sm:inline">Sign In</span>
                </button>
              )}

              {/* Cart Trigger Button */}
              <motion.button
                onClick={() => setIsCartOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-2.5 bg-white/80 hover:bg-white text-neutral-900 rounded-full border border-neutral-200 shadow-sm transition flex items-center justify-center"
                aria-label="Open shopping cart"
              >
                <Image src="/cart-icon.png" alt="Cart" width={20} height={20} className="object-contain" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-700 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                    {totalItems}
                  </span>
                )}
              </motion.button>

              {/* Admin Link */}
              {session?.user?.email === "mahrajput22@gmail.com" && (
                <a
                  href="/admin"
                  className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full text-xs font-bold transition shadow-sm"
                >
                  <ShieldCheck size={14} className="text-amber-400" />
                  Admin
                </a>
              )}

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2.5 bg-white/80 hover:bg-white text-neutral-900 rounded-full border border-neutral-200 shadow-sm transition flex items-center justify-center"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden bg-white/95 backdrop-blur-md border-t border-neutral-200 px-6 py-5 shadow-xl"
            >
              <div className="flex flex-col space-y-3.5 text-sm font-semibold text-neutral-800">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-amber-800 py-1 transition-colors flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <ArrowRight size={14} className="text-neutral-400" />
                  </a>
                ))}
                <div className="pt-3 border-t border-neutral-100 flex flex-col gap-2.5">
                  <a
                    href="https://www.instagram.com/alora_.pk?igsi=MXc1YWV2N21hcnc2ZA=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-2.5 bg-[#855C08] text-white rounded-xl font-bold text-xs shadow-sm hover:bg-[#6e4b06] transition"
                  >
                    Follow on Instagram
                  </a>
                  <a
                    href="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 bg-neutral-900 text-white rounded-xl font-bold text-xs shadow-sm hover:bg-neutral-800 transition flex items-center justify-center gap-1.5"
                  >
                    <ShieldCheck size={14} className="text-amber-400" />
                    Admin Panel
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />
    </>
  )
}
