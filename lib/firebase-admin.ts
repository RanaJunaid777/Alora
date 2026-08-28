import { getApps, initializeApp, cert, App } from "firebase-admin/app"
import { getFirestore as getAdminFirestore, Firestore } from "firebase-admin/firestore"

let app: App | undefined

if (getApps().length === 0) {
  try {
    const projectId = process.env.FIREBASE_PROJECT_ID
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL
    let privateKey = process.env.FIREBASE_PRIVATE_KEY

    if (projectId && clientEmail && privateKey) {
      // Handle escaped newlines in environment variable
      privateKey = privateKey.replace(/\\n/g, "\n")

      app = initializeApp({
        credential: cert({
          projectId,
          clientEmail,
          privateKey,
        }),
      })
      console.log("Firebase Admin initialized successfully.")
    } else {
      console.warn("Firebase Admin credentials missing. Operating in fallback mode.")
    }
  } catch (error) {
    console.error("Firebase Admin initialization error:", error)
  }
} else {
  app = getApps()[0]
}

export const getFirestore = (): Firestore | null => {
  if (getApps().length > 0) {
    return getAdminFirestore()
  }
  return null
}

