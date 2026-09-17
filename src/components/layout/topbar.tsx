import { useState } from 'react'
import {
  Bell,
  Check,
  ChevronDown,
  Command,
  ExternalLink,
  HelpCircle,
  LogOut,
  Menu,
  Moon,
  Paintbrush,
  Search,
  Settings,
  Sun,
  User,
} from 'lucide-react'
import {
  Avatar,
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  ScrollArea,
  Separator,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  cn,
} from 'raditail'
import { Badge } from '../ui/badge'
import { MenuShortcut } from '../ui/menu-shortcut'
import { notifications } from '../../lib/data'
import { navItems } from '../../lib/nav'
import type { RouteId } from '../../lib/nav'
import { paletteLabels, paletteSwatches } from '../../lib/palettes'
import { initialsOf, useAuth } from '../../theme/auth-context'
import { useTheme } from '../../theme/theme-context'

type TopbarProps = {
  route: RouteId
  onOpenCommand: () => void
  onOpenNav: () => void
  onNavigate: (route: RouteId) => void
}

export function Topbar({ route, onOpenCommand, onOpenNav, onNavigate }: TopbarProps) {
  const { mode, setMode, toggleMode, palette, setPalette, radius, setRadius } = useTheme()
  const { session, signOut } = useAuth()
  const [reduceMotion, setReduceMotion] = useState(false)
  const [density, setDensity] = useState('comfortable')
  const current = navItems.find((item) => item.id === route)

  const unread = notifications.filter((item) => item.unread).length
  const displayName = session?.name ?? 'Guest'
  const displayEmail = session?.email ?? 'Not signed in'

  function handleSignOut() {
    signOut()
    onNavigate('login')
  }

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-[var(--rt-border-color)] bg-[var(--rt-bg)]/80 px-4 backdrop-blur">
      <Button
        variant="ghost"
        size="sm"
        onClick={onOpenNav}
        aria-label="Open navigation"
        className="lg:hidden"
        icon={<Menu className="h-4 w-4" />}
      />

      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-semibold text-[var(--rt-fg)]">
          {current?.label ?? 'Dashboard'}
        </span>
        <span className="hidden truncate text-xs text-[var(--rt-muted-fg)] sm:block">
          {current?.description}
        </span>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              onClick={onOpenCommand}
              className="hidden gap-2 text-[var(--rt-muted-fg)] md:inline-flex"
              icon={<Search className="h-4 w-4" />}
            >
              <span className="hidden lg:inline">Search…</span>
              <kbd className="ml-2 hidden items-center gap-0.5 rounded-[var(--rt-radius-sm)] border border-[var(--rt-border-color)] bg-[var(--rt-muted-bg)] px-1.5 py-0.5 text-[10px] font-medium lg:inline-flex">
                <Command className="h-3 w-3" />K
              </kbd>
            </Button>
          </TooltipTrigger>
          <TooltipContent content="Open the command palette" placement="bottom" />
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              onClick={onOpenCommand}
              aria-label="Search"
              className="md:hidden"
              icon={<Search className="h-4 w-4" />}
            />
          </TooltipTrigger>
          <TooltipContent content="Search" placement="bottom" />
        </Tooltip>

        <Popover>
          <Tooltip>
            <TooltipTrigger asChild>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`Notifications, ${unread} unread`}
                  className="relative"
                  icon={<Bell className="h-4 w-4" />}
                />
              </PopoverTrigger>
            </TooltipTrigger>
            <TooltipContent content="Notifications" placement="bottom" />
          </Tooltip>
          <PopoverContent placement="bottom" className="w-80 p-0">
            <div className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-[var(--rt-fg)]">Notifications</p>
                <p className="text-xs text-[var(--rt-muted-fg)]">{unread} unread</p>
              </div>
              <Badge colorScheme="primary">{unread} new</Badge>
            </div>
            <Separator />
            <Tabs defaultValue="all" className="p-3">
              <TabsList className="w-full">
                <TabsTrigger value="all" className="flex-1">
                  All
                </TabsTrigger>
                <TabsTrigger value="unread" className="flex-1">
                  Unread
                </TabsTrigger>
              </TabsList>
              <TabsContent value="all">
                <NotificationList onlyUnread={false} />
              </TabsContent>
              <TabsContent value="unread">
                <NotificationList onlyUnread />
              </TabsContent>
            </Tabs>
            <Separator />
            <div className="flex items-center justify-between p-3">
              <Button variant="ghost" size="sm">
                Mark all read
              </Button>
              <Button variant="subtle" size="sm" icon={<ExternalLink className="h-3.5 w-3.5" />} iconPosition="right">
                Open inbox
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        <Tooltip>
          <TooltipTrigger asChild>
            <label className="flex cursor-pointer items-center gap-2 rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] px-3 py-1.5">
              <Sun className={cn('h-3.5 w-3.5', mode === 'light' ? 'text-brand-600' : 'text-[var(--rt-muted-fg)]')} />
              <Switch
                size="sm"
                checked={mode === 'dark'}
                onCheckedChange={(checked) => setMode(checked ? 'dark' : 'light')}
                aria-label="Toggle dark mode"
              />
              <Moon className={cn('h-3.5 w-3.5', mode === 'dark' ? 'text-brand-400' : 'text-[var(--rt-muted-fg)]')} />
            </label>
          </TooltipTrigger>
          <TooltipContent content="Toggle dark mode" placement="bottom" />
        </Tooltip>

        <DropdownMenu
          trigger={
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" aria-label="Open theme and account menu" icon={<Paintbrush className="h-4 w-4" />}>
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
            </DropdownMenuTrigger>
          }
        >
          <DropdownMenuContent alignment="right" className="w-60">
            <DropdownMenuLabel>Appearance</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={mode} onValueChange={(value) => setMode(value as 'light' | 'dark')}>
              <DropdownMenuRadioItem value="light">
                <Sun className="mr-2 h-4 w-4" />
                Light
                <MenuShortcut>⌘1</MenuShortcut>
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="dark">
                <Moon className="mr-2 h-4 w-4" />
                Dark
                <MenuShortcut>⌘2</MenuShortcut>
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Paintbrush className="mr-2 h-4 w-4" />
                Brand palette
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuRadioGroup
                  value={palette}
                  onValueChange={(value) => setPalette(value as keyof typeof paletteLabels)}
                >
                  {Object.entries(paletteLabels).map(([value, label]) => (
                    <DropdownMenuRadioItem key={value} value={value}>
                      <span
                        className="mr-2 h-3 w-3 rounded-full"
                        style={{ backgroundColor: paletteSwatches[value as keyof typeof paletteSwatches] }}
                      />
                      {label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Corner radius</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuRadioGroup value={radius} onValueChange={(value) => setRadius(value as typeof radius)}>
                  <DropdownMenuRadioItem value="sharp">Sharp</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="default">Default</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="round">Round</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Preferences</DropdownMenuLabel>
            <DropdownMenuCheckboxItem
              checked={reduceMotion}
              onCheckedChange={(checked) => setReduceMotion(Boolean(checked))}
            >
              Reduce motion
            </DropdownMenuCheckboxItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Row density</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
                  <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="spacious">Spacious</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Account</DropdownMenuLabel>
          <DropdownMenuItem onSelect={() => toggleMode()}>
            <Check className="mr-2 h-4 w-4" />
            Quick invert theme
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => onNavigate('settings')}>
            <User className="mr-2 h-4 w-4" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => onNavigate('settings')}>
            <Settings className="mr-2 h-4 w-4" />
            Workspace settings
          </DropdownMenuItem>
          <DropdownMenuItem>
            <HelpCircle className="mr-2 h-4 w-4" />
            Documentation
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          {session ? (
            <DropdownMenuItem className="text-[var(--rt-destructive-color)]" onSelect={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
              <MenuShortcut>⇧⌘Q</MenuShortcut>
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem onSelect={() => onNavigate('login')}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign in
            </DropdownMenuItem>
          )}
          </DropdownMenuContent>
        </DropdownMenu>

        <Separator orientation="vertical" className="h-8" />

        <DropdownMenu
          trigger={
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label="Account menu"
                className="flex items-center gap-2 rounded-full transition-opacity hover:opacity-80"
              >
                <Avatar initials={session ? initialsOf(session.name) : 'G'} className="h-9 w-9" />
              </button>
            </DropdownMenuTrigger>
          }
          contentProps={{ alignment: 'right', className: 'w-64' }}
          menuItems={[
            { type: 'label', label: displayName },
            {
              type: 'label',
              label: <span className="font-normal text-[var(--rt-muted-fg)]">{displayEmail}</span>,
            },
            { type: 'separator' },
            { label: 'Account settings', onSelect: () => onNavigate('settings') },
            { label: 'Billing', onSelect: () => onNavigate('settings') },
            { label: 'API keys', onSelect: () => onNavigate('settings') },
            { type: 'separator' },
            session
              ? { label: 'Sign out', onSelect: handleSignOut }
              : { label: 'Sign in', onSelect: () => onNavigate('login') },
          ]}
        />
      </div>
    </header>
  )
}

function NotificationList({ onlyUnread }: { onlyUnread: boolean }) {
  const items = onlyUnread ? notifications.filter((item) => item.unread) : notifications

  if (items.length === 0) {
    return <p className="p-6 text-center text-sm text-[var(--rt-muted-fg)]">You’re all caught up.</p>
  }

  return (
    <ScrollArea className="h-64">
      <ul className="flex flex-col gap-1 pr-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex gap-3 rounded-[var(--rt-radius-md)] p-2 transition-colors hover:bg-[var(--rt-muted-bg)]"
          >
            <span
              className={cn(
                'mt-1.5 h-2 w-2 shrink-0 rounded-full',
                item.unread ? 'bg-brand-500' : 'bg-[var(--rt-muted-foreground)]/40',
              )}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="truncate text-sm font-medium text-[var(--rt-fg)]">{item.title}</p>
                <span className="shrink-0 text-xs text-[var(--rt-muted-fg)]">{item.time}</span>
              </div>
              <p className="text-xs text-[var(--rt-muted-fg)]">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </ScrollArea>
  )
}
