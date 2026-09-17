import type { TextareaHTMLAttributes } from 'react'
import { cn } from 'raditail'

/** Raditail ships Input but no multiline field, so this matches its styling. */
export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'flex min-h-24 w-full rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] bg-[var(--rt-bg)] px-3 py-2 text-sm text-[var(--rt-foreground)] shadow-sm transition-colors',
        'placeholder:text-[var(--rt-muted-foreground)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rt-primary/40',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}
