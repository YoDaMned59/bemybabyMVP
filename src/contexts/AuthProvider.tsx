import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  isSignInWithEmailLink,
  onAuthStateChanged,
  sendSignInLinkToEmail,
  signInWithEmailAndPassword,
  signInWithEmailLink,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth'
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getFirebaseAuth, isFirebaseConfigured } from '../lib/firebase'
import { AuthContext } from './authContext'

const EMAIL_LINK_STORAGE = 'bemybaby_email_link'

function actionCodeSettings() {
  return {
    url: `${window.location.origin}/connexion`,
    handleCodeInApp: true,
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(() => isFirebaseConfigured())

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      return
    }
    const auth = getFirebaseAuth()
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return unsub
  }, [])

  const signInWithGoogle = useCallback(async () => {
    const auth = getFirebaseAuth()
    const provider = new GoogleAuthProvider()
    await signInWithPopup(auth, provider)
  }, [])

  const signInEmailPassword = useCallback(async (email: string, password: string) => {
    const auth = getFirebaseAuth()
    await signInWithEmailAndPassword(auth, email.trim(), password)
  }, [])

  const signUpEmailPassword = useCallback(async (email: string, password: string) => {
    const auth = getFirebaseAuth()
    await createUserWithEmailAndPassword(auth, email.trim(), password)
  }, [])

  const sendMagicLink = useCallback(async (email: string) => {
    const auth = getFirebaseAuth()
    await sendSignInLinkToEmail(auth, email.trim(), actionCodeSettings())
    window.localStorage.setItem(EMAIL_LINK_STORAGE, email.trim())
  }, [])

  const completeMagicLinkIfNeeded = useCallback(async () => {
    const auth = getFirebaseAuth()
    if (!isSignInWithEmailLink(auth, window.location.href)) return false
    let email = window.localStorage.getItem(EMAIL_LINK_STORAGE) ?? ''
    if (!email) {
      email = window.prompt('Confirme ton e-mail pour te connecter') ?? ''
    }
    if (!email) return false
    await signInWithEmailLink(auth, email, window.location.href)
    window.localStorage.removeItem(EMAIL_LINK_STORAGE)
    window.history.replaceState({}, document.title, '/connexion')
    return true
  }, [])

  const signOut = useCallback(async () => {
    await firebaseSignOut(getFirebaseAuth())
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      signInWithGoogle,
      signInEmailPassword,
      signUpEmailPassword,
      sendMagicLink,
      completeMagicLinkIfNeeded,
      signOut,
    }),
    [
      user,
      loading,
      signInWithGoogle,
      signInEmailPassword,
      signUpEmailPassword,
      sendMagicLink,
      completeMagicLinkIfNeeded,
      signOut,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
