import { createContext } from 'react'
import type { User } from 'firebase/auth'

export type AuthContextValue = {
  user: User | null
  loading: boolean
  signInWithGoogle: () => Promise<void>
  signInEmailPassword: (email: string, password: string) => Promise<void>
  signUpEmailPassword: (email: string, password: string) => Promise<void>
  sendMagicLink: (email: string) => Promise<void>
  completeMagicLinkIfNeeded: () => Promise<boolean>
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
