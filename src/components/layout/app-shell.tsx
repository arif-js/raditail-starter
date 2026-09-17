import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from 'raditail'
import { Sidebar } from './sidebar'
import { Topbar } from './topbar'
import { CommandPalette } from './command-palette'
import { cn } from 'raditail'
import type { RouteId } from '../../lib/nav'
import { useTheme } from '../../theme/theme-context'

type AppShellProps = {
  route: RouteId
  onNavigate: (route: RouteId) => void
  children: ReactNode
}

export function AppShell({ route, onNavigate, children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const { toggleMode } = useTheme()

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function handleNavigate(next: RouteId) {
    onNavigate(next)
    setNavOpen(false)
  }

  return (
    <div className="brand-wash flex min-h-screen bg-[var(--rt-muted-bg)]/40 text-[var(--rt-fg)]">
      <aside
        className={cn(
          'sticky top-0 hidden h-screen shrink-0 transition-[width] duration-200 lg:block',
          collapsed ? 'w-[72px]' : 'w-72',
        )}
      >
        <Sidebar
          route={route}
          onNavigate={handleNavigate}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((value) => !value)}
          onOpenCommand={() => setPaletteOpen(true)}
        />
      </aside>

      <Sheet open={navOpen} onOpenChange={setNavOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation</SheetTitle>
            <SheetDescription>Switch between admin sections.</SheetDescription>
          </SheetHeader>
          <Sidebar
            route={route}
            onNavigate={handleNavigate}
            collapsed={false}
            onToggleCollapse={() => setNavOpen(false)}
            onOpenCommand={() => {
              setNavOpen(false)
              setPaletteOpen(true)
            }}
          />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          route={route}
          onOpenCommand={() => setPaletteOpen(true)}
          onOpenNav={() => setNavOpen(true)}
          onNavigate={onNavigate}
        />
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1400px] space-y-6">{children}</div>
        </main>
      </div>

      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        onNavigate={handleNavigate}
        onToggleMode={toggleMode}
      />
    </div>
  )
}
