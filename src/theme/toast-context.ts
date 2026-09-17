import { createContext, useContext } from 'react'
import type { ToastProps } from 'raditail'

export type ToastColorScheme = NonNullable<ToastProps['colorScheme']>

export type ToastInput = {
  title: string
  description?: string
  colorScheme?: ToastColorScheme
  action?: { label: string; altText: string; onClick: () => void }
  duration?: number
}

export type ToastApi = {
  toast: (input: ToastInput) => void
}

export const ToastContext = createContext<ToastApi | null>(null)

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside <AppToastProvider>')
  return context
}
