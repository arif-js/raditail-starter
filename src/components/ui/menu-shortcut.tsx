import type { HTMLAttributes } from 'react'
import { cn } from 'raditail'

/**
 * Raditail exports ContextMenuShortcut but no dropdown equivalent, so this
 * matches the library's styling for keyboard hints inside dropdown menus.
 */
export function MenuShortcut({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('ml-auto text-xs tracking-widest text-[var(--rt-muted-foreground)]', className)}
      {...props}
    />
  )
}
