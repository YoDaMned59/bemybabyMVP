import { initializeApp, type FirebaseApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

export type FirebaseEnv = {
  apiKey: string
  authDomain: string
  projectId: string
  storageBucket: string
  messagingSenderId: string
  appId: string
}

function readEnv(): FirebaseEnv | null {
  const apiKey = String(import.meta.env.VITE_FIREBASE_API_KEY ?? '').trim()
  const authDomain = String(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? '').trim()
  const projectId = String(import.meta.env.VITE_FIREBASE_PROJECT_ID ?? '').trim()
  const storageBucket = String(import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? '').trim()
  const messagingSenderId = String(import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '').trim()
  const appId = String(import.meta.env.VITE_FIREBASE_APP_ID ?? '').trim()

  if (
    !apiKey ||
    !authDomain ||
    !projectId ||
    !storageBucket ||
    !messagingSenderId ||
    !appId
  ) {
    return null
  }

  return {
    apiKey,
    authDomain,
    projectId,
    storageBucket,
    messagingSenderId,
    appId,
  }
}

let app: FirebaseApp | null = null

export function isFirebaseConfigured(): boolean {
  return readEnv() !== null
}

export function getFirebaseApp(): FirebaseApp {
  if (!app) {
    const cfg = readEnv()
    if (!cfg) {
      throw new Error('Firebase non configuré : variables VITE_FIREBASE_* manquantes.')
    }
    app = initializeApp(cfg)
  }
  return app
}

export function getFirebaseAuth() {
  return getAuth(getFirebaseApp())
}

export function getDb() {
  return getFirestore(getFirebaseApp())
}
