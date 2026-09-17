import type { HTMLAttributes } from 'react'
import { cn } from 'raditail'

export type BadgeVariant = 'solid' | 'subtle' | 'outline'
export type BadgeColorScheme =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'destructive'

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant
  colorScheme?: BadgeColorScheme
}

const base =
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors'

const variantClasses: Record<BadgeVariant, Record<BadgeColorScheme, string>> = {
  solid: {
    default: 'bg-[var(--rt-foreground)] text-[var(--rt-bg)]',
    primary: 'bg-[var(--rt-primary-color)] text-[var(--rt-primary-contrast)]',
    secondary: 'bg-[var(--rt-secondary-color)] text-[var(--rt-secondary-contrast)]',
    success: 'bg-[var(--rt-success-color)] text-[var(--rt-success-contrast)]',
    warning: 'bg-[var(--rt-warning-color)] text-[var(--rt-warning-contrast)]',
    destructive: 'bg-[var(--rt-destructive-color)] text-[var(--rt-destructive-contrast)]',
  },
  subtle: {
    default: 'bg-[var(--rt-muted-bg)] text-[var(--rt-muted-fg)]',
    primary: 'bg-brand-500/15 text-brand-700 dark:text-brand-300',
    secondary: 'bg-[var(--rt-secondary-color)]/15 text-[var(--rt-secondary-color)]',
    success: 'bg-[var(--rt-success-color)]/15 text-emerald-700 dark:text-emerald-300',
    warning: 'bg-[var(--rt-warning-color)]/20 text-amber-700 dark:text-amber-300',
    destructive: 'bg-[var(--rt-destructive-color)]/15 text-red-700 dark:text-red-300',
  },
  outline: {
    default: 'border border-[var(--rt-border-color)] text-[var(--rt-muted-fg)]',
    primary: 'border border-brand-500/40 text-brand-700 dark:text-brand-300',
    secondary: 'border border-[var(--rt-secondary-color)]/40 text-[var(--rt-secondary-color)]',
    success: 'border border-[var(--rt-success-color)]/40 text-emerald-700 dark:text-emerald-300',
    warning: 'border border-[var(--rt-warning-color)]/50 text-amber-700 dark:text-amber-300',
    destructive:
      'border border-[var(--rt-destructive-color)]/40 text-red-700 dark:text-red-300',
  },
}

export function Badge({
  className,
  variant = 'subtle',
  colorScheme = 'default',
  ...props
}: BadgeProps) {
  return (
    <span className={cn(base, variantClasses[variant][colorScheme], className)} {...props} />
  )
}
