import type { ComponentType, ReactNode } from 'react'
import { TooltipProvider } from 'raditail'
import { AppShell } from './components/layout/app-shell'
import { isAuthRouteId } from './lib/nav'
import { useHashRoute } from './lib/use-hash-route'
import type { AppRouteId, AuthRouteId, RouteId } from './lib/nav'
import { AuditPage } from './pages/audit'
import { CustomersPage } from './pages/customers'
import { DashboardPage } from './pages/dashboard'
import { GalleryPage } from './pages/gallery'
import { IntegrationsPage } from './pages/integrations'
import { LoginPage } from './pages/login'
import { OrdersPage } from './pages/orders'
import { SettingsPage } from './pages/settings'
import { SignupPage } from './pages/signup'
import { ThemingPage } from './pages/theming'
import { AuthProvider } from './theme/auth-provider'
import { ThemeProvider } from './theme/theme-provider'
import { AppToastProvider } from './theme/toast-provider'

const routes: Record<AppRouteId, ComponentType> = {
  dashboard: DashboardPage,
  customers: CustomersPage,
  orders: OrdersPage,
  integrations: IntegrationsPage,
  audit: AuditPage,
  gallery: GalleryPage,
  theming: ThemingPage,
  settings: SettingsPage,
}

/** Auth screens render outside the shell, so they receive navigate as a prop. */
const authRoutes: Record<AuthRouteId, ComponentType<{ onNavigate: (route: RouteId) => void }>> = {
  login: LoginPage,
  signup: SignupPage,
}

export default function App() {
  const { route, navigate } = useHashRoute()

  let content: ReactNode
  if (isAuthRouteId(route)) {
    const AuthPage = authRoutes[route]
    content = <AuthPage onNavigate={navigate} />
  } else {
    const Page = routes[route]
    content = (
      <AppShell route={route} onNavigate={navigate}>
        <Page />
      </AppShell>
    )
  }

  return (
    <ThemeProvider>
      <AuthProvider>
        <AppToastProvider>
          <TooltipProvider delayDuration={300} skipDelayDuration={150}>{content}</TooltipProvider>
        </AppToastProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
