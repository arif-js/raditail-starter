import { useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { users } from '../lib/data'
import { AuthContext, DEMO_CREDENTIALS } from './auth-context'
import type { AuthApi, Session, SignInInput, SignUpInput } from './auth-context'

const STORAGE_KEY = 'raditail-admin:session'

const DEMO_SESSION: Session = {
  name: 'Amara Okafor',
  email: DEMO_CREDENTIALS.email,
  plan: 'Enterprise',
}

function readSession(): Session | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<Session>
    return parsed.email && parsed.name
      ? { name: parsed.name, email: parsed.email, plan: parsed.plan ?? 'Team' }
      : null
  } catch {
    return null
  }
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * A stand-in for a real auth backend: it validates shape, rejects the wrong
 * credentials, and persists a session so the shell can reflect it. No network.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(readSession)

  const signIn = useCallback(async ({ email, password, remember }: SignInInput) => {
    await wait(700)
    const matches =
      email.trim().toLowerCase() === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password
    if (!matches) {
      throw new Error('Incorrect email or password. Use the demo credentials below.')
    }
    setSession(DEMO_SESSION)
    if (remember) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_SESSION))
      } catch {
        // Private mode: the session simply will not survive a reload.
      }
    }
  }, [])

  const signUp = useCallback(async ({ name, email, plan }: SignUpInput) => {
    await wait(900)
    const taken = users.some((user) => user.email.toLowerCase() === email.trim().toLowerCase())
    if (taken) {
      throw new Error('An account with that email already exists. Try signing in instead.')
    }
    const next: Session = { name: name.trim(), email: email.trim(), plan }
    setSession(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Private mode.
    }
  }, [])

  const signOut = useCallback(() => {
    setSession(null)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Private mode.
    }
  }, [])

  const value = useMemo<AuthApi>(
    () => ({ session, signIn, signUp, signOut }),
    [session, signIn, signUp, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
