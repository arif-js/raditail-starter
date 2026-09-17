import type { ReactNode } from 'react'
import { cn } from 'raditail'

type FieldProps = {
  label: string
  htmlFor: string
  /** Rendered opposite the label, e.g. a "Forgot password?" action. */
  action?: ReactNode
  hint?: string
  error?: string
  children: ReactNode
  className?: string
}

/** Label + control + hint/error, since Raditail ships no form primitives. */
export function Field({ label, htmlFor, action, hint, error, children, className }: FieldProps) {
  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="text-sm font-medium text-[var(--rt-fg)]">
          {label}
        </label>
        {action}
      </div>
      {children}
      {error ? (
        <p className="text-xs text-[var(--rt-destructive-color)]">{error}</p>
      ) : hint ? (
        <p className="text-xs text-[var(--rt-muted-fg)]">{hint}</p>
      ) : null}
    </div>
  )
}

/** Destructive banner for form-level failures. */
export function FormError({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      role="alert"
      className={cn(
        'rounded-[var(--rt-radius-md)] border border-[var(--rt-destructive-color)]/40 bg-[var(--rt-destructive-color)]/5 px-3 py-2 text-sm text-[var(--rt-destructive-color)]',
        className,
      )}
    >
      {children}
    </p>
  )
}

/** Inline label + control row used for consent and remember-me checkboxes. */
export function CheckboxRow({ children }: { children: ReactNode }) {
  return <div className="flex items-start gap-2 text-sm text-[var(--rt-muted-fg)]">{children}</div>
}
