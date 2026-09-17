export type Trend = 'up' | 'down'

export type Metric = {
  id: string
  label: string
  value: string
  delta: string
  trend: Trend
  hint: string
}

export const metrics: Metric[] = [
  { id: 'mrr', label: 'Monthly revenue', value: '$84,230', delta: '12.4%', trend: 'up', hint: 'vs. $74,910 last month' },
  { id: 'users', label: 'Active users', value: '12,486', delta: '8.1%', trend: 'up', hint: '1,203 new this month' },
  { id: 'churn', label: 'Churn rate', value: '1.8%', delta: '0.4%', trend: 'down', hint: 'Lowest in 6 months' },
  { id: 'latency', label: 'API p95 latency', value: '184ms', delta: '23ms', trend: 'down', hint: 'Within 250ms budget' },
]

export type RevenuePoint = { month: string; revenue: number; target: number }

export const revenueSeries: RevenuePoint[] = [
  { month: 'Jan', revenue: 42, target: 40 },
  { month: 'Feb', revenue: 48, target: 44 },
  { month: 'Mar', revenue: 45, target: 48 },
  { month: 'Apr', revenue: 56, target: 52 },
  { month: 'May', revenue: 63, target: 56 },
  { month: 'Jun', revenue: 59, target: 60 },
  { month: 'Jul', revenue: 68, target: 64 },
  { month: 'Aug', revenue: 74, target: 68 },
  { month: 'Sep', revenue: 84, target: 72 },
]

export type Channel = { name: string; value: number; share: number }

export const channels: Channel[] = [
  { name: 'Organic search', value: 4820, share: 38 },
  { name: 'Direct', value: 3140, share: 25 },
  { name: 'Referral', value: 2260, share: 18 },
  { name: 'Social', value: 1508, share: 12 },
  { name: 'Email', value: 758, share: 7 },
]

export type Role = 'Owner' | 'Admin' | 'Editor' | 'Viewer'
export type UserStatus = 'active' | 'invited' | 'suspended'

export type User = {
  id: string
  name: string
  email: string
  role: Role
  status: UserStatus
  plan: 'Free' | 'Pro' | 'Team' | 'Enterprise'
  lastActive: string
  location: string
  company: string
  bio: string
  seats: number
}

export const users: User[] = [
  {
    id: 'usr_01',
    name: 'Amara Okafor',
    email: 'amara@northwind.io',
    role: 'Owner',
    status: 'active',
    plan: 'Enterprise',
    lastActive: '2 minutes ago',
    location: 'Lagos, NG',
    company: 'Northwind Labs',
    bio: 'Platform lead. Owns billing, SSO and the audit surface.',
    seats: 48,
  },
  {
    id: 'usr_02',
    name: 'Diego Marchetti',
    email: 'diego@northwind.io',
    role: 'Admin',
    status: 'active',
    plan: 'Team',
    lastActive: '18 minutes ago',
    location: 'Milan, IT',
    company: 'Northwind Labs',
    bio: 'Runs the data platform and on-call rotation.',
    seats: 12,
  },
  {
    id: 'usr_03',
    name: 'Priya Raman',
    email: 'priya@northwind.io',
    role: 'Editor',
    status: 'active',
    plan: 'Pro',
    lastActive: '3 hours ago',
    location: 'Bengaluru, IN',
    company: 'Northwind Labs',
    bio: 'Docs and developer experience. Maintains the component gallery.',
    seats: 3,
  },
  {
    id: 'usr_04',
    name: 'Lena Fischer',
    email: 'lena@brightpath.de',
    role: 'Viewer',
    status: 'invited',
    plan: 'Free',
    lastActive: 'Invite sent 1 day ago',
    location: 'Berlin, DE',
    company: 'Brightpath',
    bio: 'Finance partner reviewing usage-based billing reports.',
    seats: 1,
  },
  {
    id: 'usr_05',
    name: 'Tom Whitfield',
    email: 'tom@harborlight.co',
    role: 'Editor',
    status: 'suspended',
    plan: 'Pro',
    lastActive: '23 days ago',
    location: 'Bristol, UK',
    company: 'Harborlight',
    bio: 'Suspended pending a security review of API key usage.',
    seats: 2,
  },
  {
    id: 'usr_06',
    name: 'Sofia Álvarez',
    email: 'sofia@northwind.io',
    role: 'Admin',
    status: 'active',
    plan: 'Team',
    lastActive: 'Just now',
    location: 'Madrid, ES',
    company: 'Northwind Labs',
    bio: 'Head of support. Owns the escalation policy.',
    seats: 9,
  },
  {
    id: 'usr_07',
    name: 'Kenji Watanabe',
    email: 'kenji@orbitworks.jp',
    role: 'Viewer',
    status: 'active',
    plan: 'Pro',
    lastActive: '5 hours ago',
    location: 'Osaka, JP',
    company: 'Orbit Works',
    bio: 'Integration partner monitoring webhook delivery.',
    seats: 4,
  },
  {
    id: 'usr_08',
    name: 'Nadia Haddad',
    email: 'nadia@cedargroup.ae',
    role: 'Editor',
    status: 'invited',
    plan: 'Team',
    lastActive: 'Invite sent 4 hours ago',
    location: 'Dubai, AE',
    company: 'Cedar Group',
    bio: 'Rolling out the design system across three product teams.',
    seats: 6,
  },
]

export type OrderStatus = 'paid' | 'pending' | 'refunded' | 'failed'

export type Order = {
  id: string
  customer: string
  email: string
  amount: number
  status: OrderStatus
  method: 'Visa •••• 4242' | 'Mastercard •••• 8891' | 'ACH transfer' | 'Invoice'
  date: string
  items: number
}

export const orders: Order[] = [
  { id: 'INV-2984', customer: 'Northwind Labs', email: 'billing@northwind.io', amount: 12400, status: 'paid', method: 'Visa •••• 4242', date: 'Sep 16, 2026', items: 48 },
  { id: 'INV-2983', customer: 'Cedar Group', email: 'ap@cedargroup.ae', amount: 4800, status: 'pending', method: 'Invoice', date: 'Sep 16, 2026', items: 12 },
  { id: 'INV-2982', customer: 'Orbit Works', email: 'finance@orbitworks.jp', amount: 960, status: 'paid', method: 'Mastercard •••• 8891', date: 'Sep 15, 2026', items: 4 },
  { id: 'INV-2981', customer: 'Brightpath', email: 'lena@brightpath.de', amount: 240, status: 'refunded', method: 'Visa •••• 4242', date: 'Sep 14, 2026', items: 1 },
  { id: 'INV-2980', customer: 'Harborlight', email: 'tom@harborlight.co', amount: 1440, status: 'failed', method: 'ACH transfer', date: 'Sep 13, 2026', items: 6 },
  { id: 'INV-2979', customer: 'Meridian Health', email: 'ops@meridian.health', amount: 8600, status: 'paid', method: 'ACH transfer', date: 'Sep 12, 2026', items: 30 },
  { id: 'INV-2978', customer: 'Kestrel Analytics', email: 'ar@kestrel.ai', amount: 3200, status: 'paid', method: 'Visa •••• 4242', date: 'Sep 11, 2026', items: 10 },
  { id: 'INV-2977', customer: 'Lumen Studio', email: 'hello@lumen.studio', amount: 680, status: 'pending', method: 'Invoice', date: 'Sep 10, 2026', items: 3 },
]

export type ActivityItem = {
  id: string
  actor: string
  action: string
  target: string
  time: string
  tone: 'default' | 'success' | 'warning' | 'destructive'
}

export const activity: ActivityItem[] = [
  { id: 'a1', actor: 'Sofia Álvarez', action: 'closed escalation', target: '#4821', time: '6m ago', tone: 'success' },
  { id: 'a2', actor: 'Diego Marchetti', action: 'rotated API key for', target: 'production', time: '42m ago', tone: 'warning' },
  { id: 'a3', actor: 'Billing bot', action: 'failed charge for', target: 'Harborlight', time: '2h ago', tone: 'destructive' },
  { id: 'a4', actor: 'Priya Raman', action: 'published', target: 'v0.2.1 release notes', time: '4h ago', tone: 'default' },
  { id: 'a5', actor: 'Amara Okafor', action: 'enabled SSO for', target: 'Northwind Labs', time: 'Yesterday', tone: 'success' },
]

export type Task = { id: string; label: string; done: boolean; owner: string }

export const initialTasks: Task[] = [
  { id: 't1', label: 'Review Q3 revenue recognition', done: true, owner: 'Lena' },
  { id: 't2', label: 'Ship the design-token migration', done: false, owner: 'Priya' },
  { id: 't3', label: 'Confirm SOC 2 evidence with auditor', done: false, owner: 'Amara' },
  { id: 't4', label: 'Trim p95 latency under 200ms', done: true, owner: 'Diego' },
]

export type TeamMember = {
  id: string
  name: string
  role: string
  status: 'online' | 'away' | 'offline'
  timezone: string
  load: number
}

export const team: TeamMember[] = [
  { id: 'tm1', name: 'Amara Okafor', role: 'Platform lead', status: 'online', timezone: 'WAT (UTC+1)', load: 82 },
  { id: 'tm2', name: 'Diego Marchetti', role: 'Data platform', status: 'online', timezone: 'CEST (UTC+2)', load: 64 },
  { id: 'tm3', name: 'Priya Raman', role: 'DX & docs', status: 'away', timezone: 'IST (UTC+5:30)', load: 47 },
  { id: 'tm4', name: 'Sofia Álvarez', role: 'Support lead', status: 'online', timezone: 'CEST (UTC+2)', load: 91 },
  { id: 'tm5', name: 'Kenji Watanabe', role: 'Partner eng', status: 'offline', timezone: 'JST (UTC+9)', load: 23 },
]

export type Integration = { id: string; name: string; detail: string; enabled: boolean }

export const integrations: Integration[] = [
  { id: 'i1', name: 'Stripe', detail: 'Sync invoices and payment intents.', enabled: true },
  { id: 'i2', name: 'Slack', detail: 'Post charge failures to #revenue.', enabled: true },
  { id: 'i3', name: 'Linear', detail: 'Open issues from support escalations.', enabled: false },
  { id: 'i4', name: 'Datadog', detail: 'Forward API latency and error budgets.', enabled: true },
  { id: 'i5', name: 'Segment', detail: 'Stream product events to the warehouse.', enabled: false },
]

export type Invoice = {
  id: string
  number: string
  amount: string
  date: string
  status: 'Paid' | 'Open' | 'Past due'
}

export const invoices: Invoice[] = [
  { id: 'b1', number: 'INV-2026-091', amount: '$1,240.00', date: 'Sep 1, 2026', status: 'Paid' },
  { id: 'b2', number: 'INV-2026-090', amount: '$1,240.00', date: 'Aug 1, 2026', status: 'Paid' },
  { id: 'b3', number: 'INV-2026-089', amount: '$1,180.00', date: 'Jul 1, 2026', status: 'Paid' },
  { id: 'b4', number: 'INV-2026-092', amount: '$1,420.00', date: 'Oct 1, 2026', status: 'Open' },
  { id: 'b5', number: 'INV-2026-088', amount: '$980.00', date: 'Jun 1, 2026', status: 'Past due' },
]

export type Faq = { id: string; question: string; answer: string }

export const faqs: Faq[] = [
  {
    id: 'f1',
    question: 'How do I theme Raditail components?',
    answer:
      'Every component reads from CSS variables such as --rt-primary and --rt-radius-md. Override them on :root, a [data-theme] scope, or a single element, and the whole component tree follows.',
  },
  {
    id: 'f2',
    question: 'Do I need to install the Radix primitives myself?',
    answer:
      'They are peer dependencies, so your package manager installs them alongside raditail. Keep them installed: the package entry point re-exports every component at once.',
  },
  {
    id: 'f3',
    question: 'Why is node_modules/raditail/dist in the Tailwind content list?',
    answer:
      'Component classes live in the published build rather than your source, so Tailwind has to scan the dist output or the utilities are purged and the UI renders unstyled.',
  },
  {
    id: 'f4',
    question: 'Can I use these components in dark mode?',
    answer:
      'Yes. Set data-theme="dark" (or add the dark class) on a root element. The token sheet swaps semantic colors, and this admin panel shifts the brand one shade lighter for contrast.',
  },
]

export type Notification = { id: string; title: string; body: string; time: string; unread: boolean }

export const notifications: Notification[] = [
  { id: 'n1', title: 'Charge failed', body: 'Harborlight — ACH transfer declined.', time: '2h ago', unread: true },
  { id: 'n2', title: 'Seat limit reached', body: 'Cedar Group is at 6 of 6 seats.', time: '5h ago', unread: true },
  { id: 'n3', title: 'New team member', body: 'Nadia Haddad accepted the invite.', time: 'Yesterday', unread: false },
  { id: 'n4', title: 'Weekly digest', body: 'Revenue up 12.4% week over week.', time: '2 days ago', unread: false },
]

export type Permission = { id: string; label: string; detail: string }

export const permissions: Permission[] = [
  { id: 'p1', label: 'Billing access', detail: 'View invoices and update payment methods.' },
  { id: 'p2', label: 'Member management', detail: 'Invite, suspend and change roles.' },
  { id: 'p3', label: 'API keys', detail: 'Create and revoke production credentials.' },
  { id: 'p4', label: 'Audit log export', detail: 'Download the compliance event history.' },
]

export type AuditEntry = { id: string; event: string; actor: string; ip: string; time: string }

export const auditLog: AuditEntry[] = [
  { id: 'l1', event: 'apikey.rotated', actor: 'diego@northwind.io', ip: '203.0.113.42', time: 'Sep 17, 09:14' },
  { id: 'l2', event: 'member.suspended', actor: 'amara@northwind.io', ip: '198.51.100.7', time: 'Sep 17, 08:02' },
  { id: 'l3', event: 'sso.enabled', actor: 'amara@northwind.io', ip: '198.51.100.7', time: 'Sep 16, 17:38' },
  { id: 'l4', event: 'invoice.refunded', actor: 'billing-bot', ip: '10.0.0.14', time: 'Sep 16, 11:20' },
]

export function currency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function initialsOf(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}
