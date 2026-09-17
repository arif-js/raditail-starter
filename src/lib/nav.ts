import {
  Blocks,
  LayoutDashboard,
  LogIn,
  Palette,
  Plug,
  Receipt,
  ScrollText,
  Settings,
  UserPlus,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type AppRouteId =
  | 'dashboard'
  | 'customers'
  | 'orders'
  | 'integrations'
  | 'audit'
  | 'gallery'
  | 'theming'
  | 'settings'

/** Rendered outside the admin shell, without sidebar or topbar. */
export type AuthRouteId = 'login' | 'signup'

export type RouteId = AppRouteId | AuthRouteId

export const authRoutes: AuthRouteId[] = ['login', 'signup']

export type NavItem = {
  /** Auth routes are included so the shell can link to them. */
  id: RouteId
  label: string
  icon: LucideIcon
  group: string
  description: string
  badge?: string
}

export const navItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    group: 'Overview',
    description: 'Revenue, adoption and service health at a glance.',
  },
  {
    id: 'customers',
    label: 'Customers',
    icon: Users,
    group: 'Manage',
    description: 'Seats, roles and plan assignments.',
    badge: '8',
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: Receipt,
    group: 'Manage',
    description: 'Invoices, payment status and refunds.',
    badge: '3',
  },
  {
    id: 'integrations',
    label: 'Integrations',
    icon: Plug,
    group: 'Platform',
    description: 'Connected services and sync health.',
  },
  {
    id: 'audit',
    label: 'Audit log',
    icon: ScrollText,
    group: 'Platform',
    description: 'Compliance event history for the workspace.',
  },
  {
    id: 'gallery',
    label: 'Components',
    icon: Blocks,
    group: 'Design system',
    description: 'Every Raditail component in one gallery.',
  },
  {
    id: 'theming',
    label: 'Theming',
    icon: Palette,
    group: 'Design system',
    description: 'Brand tokens, radius scale and dark mode.',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    group: 'Design system',
    description: 'Workspace profile, permissions and billing.',
  },
  {
    id: 'login',
    label: 'Sign in',
    icon: LogIn,
    group: 'Account',
    description: 'Sign-in screen with validation and demo credentials.',
  },
  {
    id: 'signup',
    label: 'Create account',
    icon: UserPlus,
    group: 'Account',
    description: 'Sign-up screen with a password strength meter.',
  },
]

export const navGroups = ['Overview', 'Manage', 'Platform', 'Design system', 'Account'] as const

export function isRouteId(value: string): value is RouteId {
  return navItems.some((item) => item.id === value) || (authRoutes as string[]).includes(value)
}

export function isAuthRouteId(value: string): value is AuthRouteId {
  return (authRoutes as string[]).includes(value)
}
