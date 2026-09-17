import { useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider as RaditailToastProvider,
  ToastTitle,
  ToastViewport,
} from 'raditail'
import { ToastContext } from './toast-context'
import type { ToastApi, ToastInput } from './toast-context'

type ToastRecord = ToastInput & { id: number }

/** Thin state layer over Raditail's Toast primitives. */
export function AppToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([])

  const toast = useCallback((input: ToastInput) => {
    setToasts((prev) => [...prev, { ...input, id: Date.now() + Math.random() }])
  }, [])

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const value = useMemo<ToastApi>(() => ({ toast }), [toast])

  return (
    <ToastContext.Provider value={value}>
      <RaditailToastProvider swipeDirection="right">
        {children}
        {toasts.map((item) => (
          <Toast
            key={item.id}
            open
            duration={item.duration ?? 5000}
            colorScheme={item.colorScheme ?? 'default'}
            onOpenChange={(open) => {
              if (!open) dismiss(item.id)
            }}
          >
            <div className="grid gap-1">
              <ToastTitle>{item.title}</ToastTitle>
              {item.description ? <ToastDescription>{item.description}</ToastDescription> : null}
            </div>
            {item.action ? (
              <ToastAction
                altText={item.action.altText}
                onClick={() => {
                  item.action?.onClick()
                  dismiss(item.id)
                }}
              >
                {item.action.label}
              </ToastAction>
            ) : null}
            <ToastClose />
          </Toast>
        ))}
        <ToastViewport position="bottom-right" />
      </RaditailToastProvider>
    </ToastContext.Provider>
  )
}
