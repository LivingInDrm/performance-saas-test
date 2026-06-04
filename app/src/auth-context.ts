import { createContext } from 'react'

export type User = {
  name: string
  email: string
  business: string
  initials: string
}

export type AuthContextValue = {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
