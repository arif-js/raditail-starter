import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  Ban,
  Copy,
  Filter,
  Mail,
  MoreHorizontal,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  UserCog,
} from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Avatar,
  Button,
  Checkbox,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuTrigger,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Input,
  Progress,
  RadioGroup,
  RadioGroupItem,
  ScrollArea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from 'raditail'
import { Badge } from '../components/ui/badge'
import { Card, CardContent } from '../components/ui/card'
import { PageHeader } from '../components/ui/page-header'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { users as seedUsers } from '../lib/data'
import type { Role, User, UserStatus } from '../lib/data'
import { useToast } from '../theme/toast-context'

const roleOptions: Role[] = ['Owner', 'Admin', 'Editor', 'Viewer']

const statusColor: Record<UserStatus, 'success' | 'warning' | 'destructive'> = {
  active: 'success',
  invited: 'warning',
  suspended: 'destructive',
}

export function CustomersPage() {
  const { toast } = useToast()
  const [rows, setRows] = useState<User[]>(seedUsers)
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [activeUser, setActiveUser] = useState<User | null>(null)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [invitePlan, setInvitePlan] = useState('team')
  const [inviteRole, setInviteRole] = useState<Role>('Editor')
  const [grantBilling, setGrantBilling] = useState(true)
  const [grantApi, setGrantApi] = useState(false)
  const [sendWelcome, setSendWelcome] = useState(true)

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return rows.filter((user) => {
      const matchesTerm =
        term.length === 0 ||
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.company.toLowerCase().includes(term)
      const matchesRole = roleFilter === 'all' || user.role === roleFilter
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter
      return matchesTerm && matchesRole && matchesStatus
    })
  }, [rows, query, roleFilter, statusFilter])

  function removeUser(user: User) {
    setRows((prev) => prev.filter((item) => item.id !== user.id))
    toast({
      title: `${user.name} removed`,
      description: 'Their sessions were revoked immediately.',
      colorScheme: 'destructive',
      action: { label: 'Undo', altText: 'Undo removal', onClick: () => setRows(seedUsers) },
    })
  }

  function changeRole(user: User, role: Role) {
    setRows((prev) => prev.map((item) => (item.id === user.id ? { ...item, role } : item)))
    toast({ title: 'Role updated', description: `${user.name} is now a ${role}.`, colorScheme: 'success' })
  }

  function toggleStatus(user: User) {
    const next: UserStatus = user.status === 'suspended' ? 'active' : 'suspended'
    setRows((prev) => prev.map((item) => (item.id === user.id ? { ...item, status: next } : item)))
    toast({
      title: next === 'suspended' ? 'Member suspended' : 'Member reinstated',
      description: `${user.name} can ${next === 'suspended' ? 'no longer' : 'again'} access the workspace.`,
      colorScheme: next === 'suspended' ? 'warning' : 'success',
    })
  }

  return (
    <>
      <PageHeader
        title="Customers"
        description="Manage seats, roles and plan assignments across the workspace."
        actions={
          <>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  icon={<SlidersHorizontal className="h-4 w-4" />}
                  onClick={() => toast({ title: 'Columns saved', description: 'Your table layout is stored per user.' })}
                >
                  Columns
                </Button>
              </TooltipTrigger>
              <TooltipContent content="Choose visible columns" placement="bottom" />
            </Tooltip>

            <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
              <DialogTrigger asChild>
                <Button colorScheme="primary" icon={<Plus className="h-4 w-4" />}>
                  Invite member
                </Button>
              </DialogTrigger>
              <DialogContent
                size="lg"
                footer={
                  <>
                    <Button variant="ghost" onClick={() => setInviteOpen(false)}>
                      Cancel
                    </Button>
                    <Button
                      colorScheme="primary"
                      icon={<Mail className="h-4 w-4" />}
                      onClick={() => {
                        setInviteOpen(false)
                        toast({
                          title: 'Invitation sent',
                          description: `${sendWelcome ? 'A welcome email is on its way.' : 'No email was sent.'}`,
                          colorScheme: 'success',
                        })
                      }}
                    >
                      Send invite
                    </Button>
                  </>
                }
              >
                <DialogHeader>
                  <DialogTitle>Invite a member</DialogTitle>
                  <DialogDescription>
                    Invitees join the Northwind Labs workspace with the permissions you grant below.
                  </DialogDescription>
                </DialogHeader>

                <div className="grid gap-5 py-2 md:grid-cols-2">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="invite-name">
                        Full name
                      </label>
                      <Input id="invite-name" placeholder="Ada Lovelace" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="invite-email">
                        Work email
                      </label>
                      <Input id="invite-email" type="email" placeholder="ada@company.com" />
                    </div>
                    <div className="space-y-2">
                      <span className="text-sm font-medium">Role</span>
                      <Select value={inviteRole} onValueChange={(value) => setInviteRole(value as Role)}>
                        <SelectTrigger className="w-full" aria-label="Role">
                          <SelectValue placeholder="Pick a role" />
                        </SelectTrigger>
                        <SelectContent>
                          {roleOptions.map((role) => (
                            <SelectItem key={role} value={role}>
                              {role}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <span className="text-sm font-medium">Plan</span>
                      <RadioGroup value={invitePlan} onValueChange={setInvitePlan} className="gap-2">
                        {[
                          { value: 'pro', label: 'Pro', hint: 'Single seat, community support' },
                          { value: 'team', label: 'Team', hint: 'Shared billing and roles' },
                          { value: 'enterprise', label: 'Enterprise', hint: 'SSO, audit log, SLA' },
                        ].map((option) => (
                          <label
                            key={option.value}
                            htmlFor={`plan-${option.value}`}
                            className="flex cursor-pointer items-start gap-3 rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-3"
                          >
                            <RadioGroupItem id={`plan-${option.value}`} value={option.value} />
                            <span className="flex flex-col">
                              <span className="text-sm font-medium text-[var(--rt-fg)]">{option.label}</span>
                              <span className="text-xs text-[var(--rt-muted-fg)]">{option.hint}</span>
                            </span>
                          </label>
                        ))}
                      </RadioGroup>
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <Checkbox
                        id="grant-billing"
                        checked={grantBilling}
                        onCheckedChange={(checked) => setGrantBilling(checked === true)}
                        label="Allow billing access"
                      />
                      <Checkbox
                        id="grant-api"
                        checked={grantApi}
                        onCheckedChange={(checked) => setGrantApi(checked === true)}
                        label="Allow API key management"
                      />
                    </div>

                    <div className="flex items-center justify-between rounded-[var(--rt-radius-md)] bg-[var(--rt-muted-bg)] p-3">
                      <span className="flex flex-col">
                        <span className="text-sm font-medium text-[var(--rt-fg)]">Send welcome email</span>
                        <span className="text-xs text-[var(--rt-muted-fg)]">Includes a setup checklist.</span>
                      </span>
                      <Switch checked={sendWelcome} onCheckedChange={setSendWelcome} aria-label="Send welcome email" />
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </>
        }
      />

      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 pt-5">
            <div className="relative min-w-56 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--rt-muted-fg)]" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name, email or company…"
                className="pl-9"
                aria-label="Search customers"
              />
            </div>

            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-40" aria-label="Filter by role">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All roles</SelectItem>
                {roleOptions.map((role) => (
                  <SelectItem key={role} value={role}>
                    {role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40" aria-label="Filter by status">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="invited">Invited</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>

            <Badge variant="outline">
              <Filter className="h-3 w-3" />
              {filtered.length} of {rows.length}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 p-12 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--rt-muted-bg)]">
                <Search className="h-5 w-5 text-[var(--rt-muted-fg)]" />
              </span>
              <p className="text-sm font-medium text-[var(--rt-fg)]">No customers match those filters</p>
              <p className="max-w-sm text-sm text-[var(--rt-muted-fg)]">
                Try a different search term, or clear the role and status filters to see everyone.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setQuery('')
                  setRoleFilter('all')
                  setStatusFilter('all')
                }}
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last active</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((user) => (
                  <ContextMenu key={user.id}>
                    <ContextMenuTrigger asChild>
                      <TableRow>
                        <TableCell>
                          <HoverCard>
                            <HoverCardTrigger asChild>
                              <button
                                type="button"
                                className="flex items-center gap-3 text-left"
                                onClick={() => setActiveUser(user)}
                              >
                                <Avatar
                                  initials={user.name
                                    .split(' ')
                                    .map((part) => part[0])
                                    .join('')
                                    .slice(0, 2)}
                                  className="h-9 w-9"
                                />
                                <span className="flex min-w-0 flex-col">
                                  <span className="truncate text-sm font-medium text-[var(--rt-fg)]">
                                    {user.name}
                                  </span>
                                  <span className="truncate text-xs text-[var(--rt-muted-fg)]">{user.email}</span>
                                </span>
                              </button>
                            </HoverCardTrigger>
                            <HoverCardContent placement="right" className="w-72">
                              <div className="flex items-center gap-3">
                                <Avatar
                                  initials={user.name
                                    .split(' ')
                                    .map((part) => part[0])
                                    .join('')
                                    .slice(0, 2)}
                                  className="h-10 w-10"
                                />
                                <div>
                                  <p className="text-sm font-semibold text-[var(--rt-fg)]">{user.name}</p>
                                  <p className="text-xs text-[var(--rt-muted-fg)]">{user.company}</p>
                                </div>
                              </div>
                              <Separator className="my-3" />
                              <p className="text-xs text-[var(--rt-muted-fg)]">{user.bio}</p>
                              <div className="mt-3 flex items-center gap-2">
                                <Badge colorScheme="primary" variant="subtle">
                                  {user.plan}
                                </Badge>
                                <Badge colorScheme="default" variant="outline">
                                  {user.location}
                                </Badge>
                              </div>
                              <div className="mt-3 space-y-1">
                                <div className="flex items-center justify-between text-xs text-[var(--rt-muted-fg)]">
                                  <span>Seat usage</span>
                                  <span>
                                    {user.seats} / {user.seats + 4}
                                  </span>
                                </div>
                                <Progress value={(user.seats / (user.seats + 4)) * 100} size="sm" />
                              </div>
                            </HoverCardContent>
                          </HoverCard>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{user.role}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="subtle" colorScheme="primary">
                            {user.plan}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge colorScheme={statusColor[user.status]} variant="subtle">
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-[var(--rt-muted-fg)]">{user.lastActive}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  aria-label={`Email ${user.name}`}
                                  icon={<Mail className="h-4 w-4" />}
                                  onClick={() =>
                                    toast({ title: 'Draft started', description: `To: ${user.email}` })
                                  }
                                />
                              </TooltipTrigger>
                              <TooltipContent content="Send email" placement="top" />
                            </Tooltip>

                            <DropdownMenu
                              trigger={
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm" aria-label={`Actions for ${user.name}`} icon={<MoreHorizontal className="h-4 w-4" />} />
                                </DropdownMenuTrigger>
                              }
                              menuItems={[
                                { label: 'View profile', onSelect: () => setActiveUser(user) },
                                {
                                  label: 'Copy email',
                                  onSelect: () => {
                                    void navigator.clipboard?.writeText(user.email)
                                    toast({ title: 'Email copied', description: user.email })
                                  },
                                },
                                { type: 'separator' },
                                { label: `Make admin`, onSelect: () => changeRole(user, 'Admin') },
                                { label: `Make viewer`, onSelect: () => changeRole(user, 'Viewer') },
                                { type: 'separator' },
                                {
                                  label: user.status === 'suspended' ? 'Reinstate member' : 'Suspend member',
                                  onSelect: () => toggleStatus(user),
                                },
                                { label: 'Remove from workspace', onSelect: () => removeUser(user) },
                              ]}
                            />
                          </div>
                        </TableCell>
                      </TableRow>
                    </ContextMenuTrigger>

                    <ContextMenuContent className="w-56">
                      <ContextMenuLabel inset>{user.name}</ContextMenuLabel>
                      <ContextMenuSeparator />
                      <ContextMenuItem inset onSelect={() => setActiveUser(user)}>
                        <UserCog className="mr-2 h-4 w-4" />
                        Open profile
                      </ContextMenuItem>
                      <ContextMenuItem
                        inset
                        onSelect={() => {
                          void navigator.clipboard?.writeText(user.email)
                          toast({ title: 'Email copied', description: user.email })
                        }}
                      >
                        <Copy className="mr-2 h-4 w-4" />
                        Copy email
                        <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                      </ContextMenuItem>
                      <ContextMenuSeparator />
                      <ContextMenuSub>
                        <ContextMenuSubTrigger inset>
                          <ShieldCheck className="mr-2 h-4 w-4" />
                          Change role
                        </ContextMenuSubTrigger>
                        <ContextMenuSubContent>
                          <ContextMenuRadioGroup
                            value={user.role}
                            onValueChange={(value) => changeRole(user, value as Role)}
                          >
                            {roleOptions.map((role) => (
                              <ContextMenuRadioItem key={role} value={role}>
                                {role}
                              </ContextMenuRadioItem>
                            ))}
                          </ContextMenuRadioGroup>
                        </ContextMenuSubContent>
                      </ContextMenuSub>
                      <ContextMenuItem inset onSelect={() => toggleStatus(user)}>
                        <Ban className="mr-2 h-4 w-4" />
                        {user.status === 'suspended' ? 'Reinstate' : 'Suspend'}
                      </ContextMenuItem>
                      <ContextMenuSeparator />
                      <ContextMenuItem
                        inset
                        className="text-[var(--rt-destructive-color)]"
                        onSelect={() => removeUser(user)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Remove
                      </ContextMenuItem>
                    </ContextMenuContent>
                  </ContextMenu>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>

        <Sheet open={activeUser !== null} onOpenChange={(open) => !open && setActiveUser(null)}>
          <SheetContent side="right" className="w-full sm:max-w-md">
            {activeUser ? (
              <>
                <SheetHeader>
                  <div className="flex items-center gap-3">
                    <Avatar
                      initials={activeUser.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                      className="h-12 w-12"
                    />
                    <div className="min-w-0">
                      <SheetTitle className="truncate">{activeUser.name}</SheetTitle>
                      <SheetDescription className="truncate">{activeUser.email}</SheetDescription>
                    </div>
                  </div>
                </SheetHeader>

                <ScrollArea className="mt-4 h-[calc(100vh-15rem)] pr-2">
                  <Tabs defaultValue="overview">
                    <TabsList className="w-full">
                      <TabsTrigger value="overview" className="flex-1">
                        Overview
                      </TabsTrigger>
                      <TabsTrigger value="permissions" className="flex-1">
                        Permissions
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-4 pt-4">
                      <div className="grid grid-cols-2 gap-3">
                        <DetailTile label="Role" value={activeUser.role} />
                        <DetailTile label="Plan" value={activeUser.plan} />
                        <DetailTile label="Company" value={activeUser.company} />
                        <DetailTile label="Location" value={activeUser.location} />
                      </div>
                      <div>
                        <p className="mb-2 text-sm font-medium text-[var(--rt-fg)]">About</p>
                        <p className="text-sm text-[var(--rt-muted-fg)]">{activeUser.bio}</p>
                      </div>
                      <Separator />
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-[var(--rt-muted-fg)]">Seats consumed</span>
                          <span className="font-medium">
                            {activeUser.seats} of {activeUser.seats + 4}
                          </span>
                        </div>
                        <Progress value={(activeUser.seats / (activeUser.seats + 4)) * 100} />
                      </div>
                    </TabsContent>

                    <TabsContent value="permissions" className="space-y-3 pt-4">
                      {[
                        { id: 'billing', label: 'Billing access', detail: 'Invoices and payment methods.' },
                        { id: 'members', label: 'Member management', detail: 'Invite and suspend members.' },
                        { id: 'keys', label: 'API keys', detail: 'Create and revoke credentials.' },
                      ].map((permission) => (
                        <div
                          key={permission.id}
                          className="flex items-center justify-between rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-3"
                        >
                          <span className="flex flex-col">
                            <span className="text-sm font-medium text-[var(--rt-fg)]">{permission.label}</span>
                            <span className="text-xs text-[var(--rt-muted-fg)]">{permission.detail}</span>
                          </span>
                          <Switch
                            defaultChecked={permission.id === 'members'}
                            aria-label={permission.label}
                            onCheckedChange={(checked) =>
                              toast({
                                title: `${permission.label} ${checked ? 'granted' : 'revoked'}`,
                                colorScheme: checked ? 'success' : 'warning',
                              })
                            }
                          />
                        </div>
                      ))}
                    </TabsContent>
                  </Tabs>
                </ScrollArea>

                <SheetFooter>
                  <Button variant="outline" onClick={() => setActiveUser(null)}>
                    Close
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        colorScheme="destructive"
                        variant="solid"
                        icon={<Trash2 className="h-4 w-4" />}
                      >
                        Remove member
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-[var(--rt-destructive-color)]" />
                          Remove {activeUser.name}?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          This revokes every active session and frees one seat. The action is logged in the
                          audit trail.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel variant="outline">Keep member</AlertDialogCancel>
                        <AlertDialogAction
                          colorScheme="destructive"
                          onClick={() => {
                            removeUser(activeUser)
                            setActiveUser(null)
                          }}
                        >
                          Remove permanently
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </SheetFooter>
              </>
            ) : null}
          </SheetContent>
        </Sheet>
    </>
  )
}

function DetailTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-3">
      <p className="text-xs text-[var(--rt-muted-fg)]">{label}</p>
      <p className="truncate text-sm font-medium text-[var(--rt-fg)]">{value}</p>
    </div>
  )
}
