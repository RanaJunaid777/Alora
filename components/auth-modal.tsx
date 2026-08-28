"use client"

import { motion, AnimatePresence } from "framer-motion"
import { signIn } from "next-auth/react"
import { X, Gift, Sparkles, ShieldCheck } from "lucide-react"

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  subtitle?: string
}

export function AuthModal({
  isOpen,
  onClose,
  title = "Welcome to Alora.pk",
  subtitle = "Sign in or sign up with Google to customize and place your gift box orders.",
}: AuthModalProps) {
  if (!isOpen) return null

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

        {/* Modal Window */}
        <motion.div
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-neutral-100 overflow-hidden z-10"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-900 rounded-full hover:bg-neutral-100 transition z-20"
          >
            <X size={20} />
          </button>

          {/* Header Banner */}
          <div className="bg-gradient-to-br from-[#855C08] to-[#593d05] p-6 text-white text-center relative overflow-hidden">
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mx-auto mb-3 border border-white/20">
              <Gift size={24} className="text-amber-200" />
            </div>
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="text-xs text-white/90 mt-1 max-w-xs mx-auto leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Content Body */}
          <div className="p-6">
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-xs text-neutral-600 bg-amber-50/50 p-2.5 rounded-xl border border-amber-100/50">
                <Sparkles size={16} className="text-amber-700 flex-shrink-0" />
                <span>Instant Google 1-Click Login & Order Tracking</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-neutral-600 bg-neutral-50 p-2.5 rounded-xl border border-neutral-100">
                <ShieldCheck size={16} className="text-emerald-700 flex-shrink-0" />
                <span>Secure nationwide delivery across Pakistan</span>
              </div>
            </div>

            {/* Google Login Button */}
            <button
              onClick={() => signIn("google", { callbackUrl: window.location.href })}
              className="w-full flex items-center justify-center gap-3 bg-white hover:bg-neutral-50 text-neutral-800 font-bold py-3.5 px-4 rounded-2xl border border-neutral-300 shadow-sm hover:shadow transition duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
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
              Continue with Google
            </button>

            <p className="text-[11px] text-neutral-400 text-center mt-4">
              By continuing, you agree to Alora.pk's Terms & Delivery Policies.
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
