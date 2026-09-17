import { createContext, useContext } from 'react'

/** The credentials advertised on the sign-in page for this demo. */
export const DEMO_CREDENTIALS = { email: 'amara@northwind.io', password: 'raditail2026' }

export type Session = {
  name: string
  email: string
  plan: string
}

export type SignInInput = {
  email: string
  password: string
  remember: boolean
}

export type SignUpInput = {
  name: string
  email: string
  password: string
  plan: string
}

export type AuthApi = {
  session: Session | null
  signIn: (input: SignInInput) => Promise<void>
  signUp: (input: SignUpInput) => Promise<void>
  signOut: () => void
}

export const AuthContext = createContext<AuthApi | null>(null)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>')
  return context
}

export function initialsOf(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}
