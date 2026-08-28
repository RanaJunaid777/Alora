import type { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"

export const authOptions: NextAuthOptions = {
  providers: [
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          }),
        ]
      : []),
  ],
  callbacks: {
    async signIn({ user, account }) {
      // Allow all Google accounts to sign in (customers + admin)
      if (account?.provider === "google") {
        return true
      }
      return false
    },
    async jwt({ token, user }) {
      if (user) {
        const allowedAdminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
        token.role = token.email?.trim().toLowerCase() === allowedAdminEmail ? "admin" : "user"
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        ;(session.user as any).role = token.role || "user"
      }
      return session
    },
  },
  pages: {
    signIn: "/admin/login",
    error: "/admin/login",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET || "alora-secret-key-321456987",
}

