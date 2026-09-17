import { useMemo, useState } from 'react'
import { CornerDownLeft, Search } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Input,
  ScrollArea,
  Separator,
  cn,
} from 'raditail'
import { Badge } from '../ui/badge'
import { navItems } from '../../lib/nav'
import type { RouteId } from '../../lib/nav'

type CommandPaletteProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (route: RouteId) => void
  onToggleMode: () => void
}

export function CommandPalette({ open, onOpenChange, onNavigate, onToggleMode }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [highlighted, setHighlighted] = useState(0)

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    const pages = navItems
      .filter((item) =>
        term.length === 0
          ? true
          : item.label.toLowerCase().includes(term) ||
            item.description.toLowerCase().includes(term) ||
            item.group.toLowerCase().includes(term),
      )
      .map((item) => ({
        id: item.id,
        label: item.label,
        hint: item.group,
        description: item.description,
        run: () => onNavigate(item.id),
      }))

    const actions = [
      {
        id: 'toggle-mode',
        label: 'Toggle dark mode',
        hint: 'Appearance',
        description: 'Switch between the light and dark token sets.',
        run: onToggleMode,
      },
    ].filter((action) =>
      term.length === 0 ? true : action.label.toLowerCase().includes(term),
    )

    return [...pages, ...actions]
  }, [query, onNavigate, onToggleMode])

  // Clamped during render rather than synced with an effect, so a shrinking
  // result list can never leave the highlight out of range.
  const activeIndex = Math.min(highlighted, Math.max(results.length - 1, 0))

  function handleOpenChange(next: boolean) {
    if (!next) {
      setQuery('')
      setHighlighted(0)
    }
    onOpenChange(next)
  }

  function handleQueryChange(value: string) {
    setQuery(value)
    setHighlighted(0)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHighlighted((index) => (index + 1) % Math.max(results.length, 1))
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setHighlighted((index) => (index - 1 + results.length) % Math.max(results.length, 1))
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      const result = results[activeIndex]
      if (result) {
        result.run()
        onOpenChange(false)
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent size="lg" className="p-0" showCloseButton={false}>
        <DialogHeader className="p-4 pb-0">
          <DialogTitle className="text-sm">Command palette</DialogTitle>
          <DialogDescription className="sr-only">
            Search pages and actions, then press enter to run the highlighted result.
          </DialogDescription>
        </DialogHeader>

        <div className="p-4" onKeyDown={handleKeyDown}>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--rt-muted-fg)]" />
            <Input
              autoFocus
              value={query}
              onChange={(event) => handleQueryChange(event.target.value)}
              placeholder="Search pages and actions…"
              className="pl-9"
              aria-label="Search pages and actions"
            />
          </div>

          <Separator className="my-3" />

          <ScrollArea className="h-72">
            {results.length === 0 ? (
              <p className="p-6 text-center text-sm text-[var(--rt-muted-fg)]">
                No results for “{query}”.
              </p>
            ) : (
              <ul className="flex flex-col gap-1 pr-2">
                {results.map((result, index) => (
                  <li key={result.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setHighlighted(index)}
                      onClick={() => {
                        result.run()
                        onOpenChange(false)
                      }}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-[var(--rt-radius-md)] px-3 py-2 text-left transition-colors',
                        index === activeIndex
                          ? 'bg-brand-600/10 dark:bg-brand-500/15'
                          : 'hover:bg-[var(--rt-muted-bg)]',
                      )}
                    >
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-sm font-medium text-[var(--rt-fg)]">
                          {result.label}
                        </span>
                        <span className="truncate text-xs text-[var(--rt-muted-fg)]">
                          {result.description}
                        </span>
                      </span>
                      <Badge variant="outline">{result.hint}</Badge>
                      {index === activeIndex ? (
                        <CornerDownLeft className="h-3.5 w-3.5 text-[var(--rt-muted-fg)]" />
                      ) : null}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  )
}
