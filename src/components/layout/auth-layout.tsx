import type { ReactNode } from 'react'
import { Check, Moon, ShieldCheck, Sun, Zap } from 'lucide-react'
import { Button, Separator, Tooltip, TooltipContent, TooltipTrigger } from 'raditail'
import { Badge } from '../ui/badge'
import { useTheme } from '../../theme/theme-context'

const highlights = [
  'Radix primitives under every interactive surface',
  'One CSS-variable layer repaints the whole app',
  'Light, dark and five brand palettes out of the box',
]

type AuthLayoutProps = {
  title: string
  description: string
  children: ReactNode
  footer: ReactNode
  /** Secondary link row under the form, e.g. "Don't have an account?". */
  aside: ReactNode
}

export function AuthLayout({ title, description, children, footer, aside }: AuthLayoutProps) {
  const { mode, toggleMode } = useTheme()

  return (
    <div className="brand-wash flex min-h-screen bg-[var(--rt-background)] text-[var(--rt-foreground)]">
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-600 to-brand-800 p-10 text-white lg:flex">
        <div className="brand-grid absolute inset-0 opacity-20" aria-hidden="true" />

        <div className="relative flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-[var(--rt-radius-md)] bg-white/15 text-lg font-bold text-white backdrop-blur">
            R
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold">Raditail Admin</span>
            <span className="text-xs text-white/70">Built with raditail@0.2.1</span>
          </span>
        </div>

        <div className="relative max-w-md space-y-6">
          <h2 className="text-3xl font-semibold leading-tight tracking-tight">
            The admin surface for teams shipping on Raditail.
          </h2>
          <ul className="space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/85">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex flex-wrap items-center gap-3 text-xs text-white/80">
          <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur">
            <ShieldCheck className="h-3.5 w-3.5" />
            SOC 2 Type II
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur">
            <Zap className="h-3.5 w-3.5" />
            99.98% uptime
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">42 members</span>
        </div>
      </div>

      <div className="flex w-full flex-col p-6 sm:p-10 lg:w-1/2">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 lg:hidden">
            <span className="flex h-8 w-8 items-center justify-center rounded-[var(--rt-radius-sm)] bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white">
              R
            </span>
            <span className="text-sm font-semibold">Raditail Admin</span>
          </span>
          <span className="hidden lg:block" />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMode}
                aria-label="Toggle dark mode"
                icon={mode === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              />
            </TooltipTrigger>
            <TooltipContent content="Toggle dark mode" placement="bottom" />
          </Tooltip>
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <div className="space-y-2">
            <Badge variant="subtle" colorScheme="primary">
              Example project
            </Badge>
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            <p className="text-sm text-[var(--rt-muted-fg)]">{description}</p>
          </div>

          <div className="mt-8 space-y-5">{children}</div>

          <Separator className="my-6" />
          <div className="text-center text-sm text-[var(--rt-muted-fg)]">{aside}</div>

          <Button
            variant="ghost"
            size="sm"
            className="mx-auto mt-6 text-[var(--rt-muted-fg)]"
            asChild
          >
            <a href="#/dashboard">Skip and browse the panel →</a>
          </Button>
        </div>

        <div className="text-center text-xs text-[var(--rt-muted-fg)]">{footer}</div>
      </div>
    </div>
  )
}
