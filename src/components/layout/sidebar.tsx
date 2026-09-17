import { useState } from 'react'
import {
  BadgeCheck,
  ChevronRight,
  ChevronsUpDown,
  Command,
  Link2,
  PanelLeftClose,
  PanelLeftOpen,
  Pin,
  Plus,
  Sparkles,
} from 'lucide-react'
import {
  Avatar,
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  DropdownMenu,
  DropdownMenuTrigger,
  Progress,
  Separator,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  cn,
} from 'raditail'
import { Badge } from '../ui/badge'
import { navGroups, navItems } from '../../lib/nav'
import type { RouteId } from '../../lib/nav'
import { initialsOf, useAuth } from '../../theme/auth-context'

const workspaces = [
  { id: 'northwind', name: 'Northwind Labs', plan: 'Enterprise', seats: '48 seats' },
  { id: 'brightpath', name: 'Brightpath', plan: 'Team', seats: '12 seats' },
  { id: 'orbit', name: 'Orbit Works', plan: 'Pro', seats: '4 seats' },
]

const pinned: { id: string; label: string; icon: typeof Link2 }[] = [
  { id: 'pin-1', label: 'Revenue report', icon: Sparkles },
  { id: 'pin-2', label: 'Webhook health', icon: Link2 },
  { id: 'pin-3', label: 'SOC 2 evidence', icon: BadgeCheck },
]

type SidebarProps = {
  route: RouteId
  onNavigate: (route: RouteId) => void
  collapsed: boolean
  onToggleCollapse: () => void
  onOpenCommand: () => void
}

export function Sidebar({
  route,
  onNavigate,
  collapsed,
  onToggleCollapse,
  onOpenCommand,
}: SidebarProps) {
  const { session } = useAuth()
  const [workspace, setWorkspace] = useState(workspaces[0])
  const [pinnedOpen, setPinnedOpen] = useState(true)

  return (
    <div className="flex h-full flex-col gap-4 border-r border-[var(--rt-border-color)] bg-[var(--rt-bg)] p-3">
      <DropdownMenu
        trigger={
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                'h-auto w-full justify-start gap-3 px-2 py-2',
                collapsed && 'w-11 justify-center px-0',
              )}
              aria-label="Switch workspace"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--rt-radius-md)] bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white shadow-sm">
                R
              </span>
              {!collapsed ? (
                <>
                  <span className="flex min-w-0 flex-1 flex-col items-start">
                    <span className="truncate text-sm font-semibold text-[var(--rt-fg)]">
                      {workspace.name}
                    </span>
                    <span className="truncate text-xs text-[var(--rt-muted-fg)]">
                      {workspace.plan} · {workspace.seats}
                    </span>
                  </span>
                  <ChevronsUpDown className="h-4 w-4 shrink-0 text-[var(--rt-muted-fg)]" />
                </>
              ) : null}
            </Button>
          </DropdownMenuTrigger>
        }
        contentProps={{ alignment: 'left', className: 'w-64' }}
        menuItems={[
          { type: 'label', label: 'Workspaces' },
          ...workspaces.map((item) => ({
            label: (
              <span className="flex w-full items-center justify-between gap-3">
                <span className="truncate">{item.name}</span>
                <span className="text-xs text-[var(--rt-muted-fg)]">{item.plan}</span>
              </span>
            ),
            onSelect: () => setWorkspace(item),
          })),
          { type: 'separator' },
          { label: <span className="flex items-center gap-2"><Plus className="h-4 w-4" />Create workspace</span> },
          {
            label: (
              <span className="flex items-center gap-2">
                <Command className="h-4 w-4" />Open command palette
              </span>
            ),
            onSelect: onOpenCommand,
          },
        ]}
      />

      <Button
        variant="outline"
        className={cn('justify-start gap-2 text-[var(--rt-muted-fg)]', collapsed && 'justify-center px-0')}
        onClick={onOpenCommand}
        icon={<Command className="h-4 w-4" />}
      >
        {!collapsed ? 'Search or jump to…' : null}
      </Button>

      {/*
        A plain scroll container, not ScrollArea: Radix wraps its content in
        `display: table; min-width: 100%`, so rows measure against max-content
        and stay ~150px wide inside the collapsed 72px rail — which pushed the
        centred icons out of view. Vertical-only navigation needs a real width.
      */}
      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
        <nav className="flex flex-col gap-5" aria-label="Primary">
          <div className="flex flex-col gap-1">
            <Collapsible open={pinnedOpen} onOpenChange={setPinnedOpen}>
              {!collapsed ? (
                <CollapsibleTrigger asChild>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-[var(--rt-radius-sm)] px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--rt-muted-fg)] transition-colors hover:bg-[var(--rt-muted-bg)]"
                  >
                    <span className="flex items-center gap-2">
                      <Pin className="h-3 w-3" />
                      Pinned
                    </span>
                    <ChevronRight
                      className={cn('h-3.5 w-3.5 transition-transform', pinnedOpen && 'rotate-90')}
                    />
                  </button>
                </CollapsibleTrigger>
              ) : null}
              <CollapsibleContent>
                <div className="flex flex-col gap-1">
                  {pinned.map((item) => (
                    <Tooltip key={item.id}>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          className={cn(
                            'flex items-center gap-2 rounded-[var(--rt-radius-sm)] px-3 py-1.5 text-sm text-[var(--rt-muted-fg)] transition-colors hover:bg-[var(--rt-muted-bg)] hover:text-[var(--rt-fg)]',
                            collapsed && 'justify-center px-0 py-2',
                          )}
                        >
                          <item.icon className="h-3.5 w-3.5 shrink-0" />
                          {!collapsed ? <span className="truncate">{item.label}</span> : null}
                        </button>
                      </TooltipTrigger>
                      {collapsed ? <TooltipContent content={item.label} placement="right" /> : null}
                    </Tooltip>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>

          {navGroups.map((group) => (
            <div key={group} className="flex flex-col gap-1">
              {!collapsed ? (
                <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--rt-muted-fg)]">
                  {group}
                </p>
              ) : (
                <Separator className="my-2" />
              )}
              {navItems
                .filter((item) => item.group === group)
                .map((item) => {
                  const active = route === item.id
                  return (
                    <Tooltip key={item.id}>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          onClick={() => onNavigate(item.id)}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'group relative flex items-center gap-3 rounded-[var(--rt-radius-md)] px-3 py-2 text-sm font-medium transition-colors',
                            collapsed && 'justify-center px-0',
                            active
                              ? 'bg-brand-600/10 text-brand-700 dark:bg-brand-500/15 dark:text-brand-200'
                              : 'text-[var(--rt-muted-fg)] hover:bg-[var(--rt-muted-bg)] hover:text-[var(--rt-fg)]',
                          )}
                        >
                          {active ? (
                            <span className="absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-brand-600 dark:bg-brand-400" />
                          ) : null}
                          <item.icon className="h-4 w-4 shrink-0" />
                          {!collapsed ? (
                            <>
                              <span className="truncate">{item.label}</span>
                              {item.badge ? (
                                <Badge
                                  variant="subtle"
                                  colorScheme={active ? 'primary' : 'default'}
                                  className="ml-auto"
                                >
                                  {item.badge}
                                </Badge>
                              ) : null}
                            </>
                          ) : null}
                        </button>
                      </TooltipTrigger>
                      {collapsed ? <TooltipContent content={item.label} placement="right" /> : null}
                    </Tooltip>
                  )
                })}
            </div>
          ))}
        </nav>
      </div>

      {!collapsed ? (
        <div className="rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] bg-[var(--rt-muted-bg)]/70 p-3">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--rt-fg)]">
            <span>Seats used</span>
            <span className="tabular-nums text-[var(--rt-muted-fg)]">42 / 50</span>
          </div>
          <Progress value={84} size="sm" className="mt-2" />
          <p className="mt-2 text-xs text-[var(--rt-muted-fg)]">
            8 seats left on the Enterprise plan.
          </p>
          <Button size="sm" colorScheme="primary" className="mt-3 w-full">
            Add seats
          </Button>
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              icon={collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
            >
              {!collapsed ? 'Collapse' : null}
            </Button>
          </TooltipTrigger>
          <TooltipContent content={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} placement="right" />
        </Tooltip>
        {!collapsed ? (
          <span className="flex min-w-0 items-center gap-2 text-xs text-[var(--rt-muted-fg)]">
            <Avatar initials={session ? initialsOf(session.name) : 'G'} className="h-6 w-6 text-[10px]" />
            <span className="truncate">{session?.email ?? 'Not signed in'}</span>
          </span>
        ) : null}
      </div>
    </div>
  )
}
