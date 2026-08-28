"use client"

import { Suspense, useEffect, useState } from "react"
import { signIn, useSession } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import { Lock, ArrowLeft, ShieldAlert, CheckCircle2, ShieldCheck } from "lucide-react"

function LoginCard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    if (session) {
      if ((session.user as any)?.role === "admin") {
        router.push("/admin")
      } else {
        setErrorMessage("Access Denied: Your Google account is not registered as the admin.")
      }
    }
  }, [session, router])

  useEffect(() => {
    const error = searchParams.get("error")
    if (error === "AccessDenied") {
      setErrorMessage("Access Denied: Only the authorized admin Google account can access this dashboard.")
    } else if (error === "OAuthSignin" || error === "OAuthCallback") {
      setErrorMessage("Could not sign in with Google. Please check your credentials.")
    } else if (error) {
      setErrorMessage("Authentication failed. Please try again.")
    }
  }, [searchParams])

  const handleGoogleLogin = async () => {
    try {
      setLoading(true)
      setErrorMessage(null)
      await signIn("google", { callbackUrl: "/admin" })
    } catch (err) {
      setErrorMessage("Failed to initiate Google sign in.")
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-neutral-200 p-8">
      <div className="text-center mb-8">
        <div className="w-14 h-14 bg-amber-50 border border-amber-200 text-[#855C08] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <ShieldCheck size={28} />
        </div>
        <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">Admin Portal</h1>
        <p className="text-sm text-neutral-600 mt-2">
          Secure Google Single Sign-On for authorized store administrators.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-6 p-4 bg-red-50 text-red-800 text-sm rounded-xl border border-red-200 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Unauthorized</p>
            <p className="text-xs text-red-700 mt-0.5 leading-relaxed">{errorMessage}</p>
          </div>
        </div>
      )}

      <button
        onClick={handleGoogleLogin}
        disabled={loading || status === "loading"}
        type="button"
        className="w-full flex items-center justify-center gap-3 bg-white border-2 border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50 text-neutral-800 font-semibold py-3.5 px-4 rounded-xl shadow-sm hover:shadow transition-all duration-200 disabled:opacity-60 cursor-pointer"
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
        <span>{loading ? "Redirecting to Google..." : "Sign In with Google"}</span>
      </button>

      <div className="mt-8 pt-6 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 size={14} className="text-emerald-600" />
          Restricted Admin Access
        </span>
        <a
          href="/"
          className="inline-flex items-center gap-1 text-neutral-600 hover:text-neutral-900 font-medium transition"
        >
          <ArrowLeft size={14} /> Back to Store
        </a>
      </div>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-[#F7F4EF] flex flex-col items-center justify-center p-4">
      <Suspense fallback={<div className="text-neutral-500">Loading...</div>}>
        <LoginCard />
      </Suspense>
    </div>
  )
}

