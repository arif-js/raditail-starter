import { useState } from 'react'
import {
  AlertTriangle,
  BellRing,
  Building2,
  CreditCard,
  Download,
  KeyRound,
  Save,
  ShieldCheck,
  Trash2,
  Upload,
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Slider,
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
import { Badge } from '../components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { PageHeader } from '../components/ui/page-header'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { Textarea } from '../components/ui/textarea'
import { invoices, permissions } from '../lib/data'
import { useToast } from '../theme/toast-context'

const plans = [
  { value: 'pro', name: 'Pro', price: '$29', detail: 'One seat, email support, 30-day history.' },
  { value: 'team', name: 'Team', price: '$99', detail: 'Shared billing, roles, 1-year history.' },
  { value: 'enterprise', name: 'Enterprise', price: 'Custom', detail: 'SSO, audit export, SLA, 90-day history.' },
]

const roles = ['Owner', 'Admin', 'Editor', 'Viewer']
const permissionMatrix: Record<string, boolean[]> = {
  'Billing access': [true, true, false, false],
  'Member management': [true, true, false, false],
  'API keys': [true, true, true, false],
  'Audit log export': [true, true, false, false],
}

export function SettingsPage() {
  const { toast } = useToast()
  const [plan, setPlan] = useState('enterprise')
  const [digest, setDigest] = useState('daily')
  const [quietHours, setQuietHours] = useState([22])
  const [maintenance, setMaintenance] = useState(false)
  const [profilePublic, setProfilePublic] = useState(true)
  const [matrix, setMatrix] = useState(permissionMatrix)

  function togglePermission(permission: string, index: number, value: boolean) {
    setMatrix((prev) => ({
      ...prev,
      [permission]: (prev[permission] ?? []).map((current, position) =>
        position === index ? value : current,
      ),
    }))
  }

  return (
    <>
      <PageHeader
        title="Settings"
        description="Workspace profile, notification rules, role permissions and billing."
        actions={
          <Button
            colorScheme="primary"
            icon={<Save className="h-4 w-4" />}
            onClick={() =>
              toast({
                title: 'Settings saved',
                description: 'Changes apply to every member immediately.',
                colorScheme: 'success',
              })
            }
          >
            Save changes
          </Button>
        }
      />

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="danger">Danger zone</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <div className="grid gap-4 xl:grid-cols-3">
            <Card className="xl:col-span-2">
              <CardHeader>
                <CardTitle>Workspace profile</CardTitle>
                <CardDescription>Shown to members and on shared report links.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex flex-wrap items-center gap-4">
                  <Avatar initials="NL" className="h-16 w-16 text-lg" />
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" icon={<Upload className="h-3.5 w-3.5" />}>
                      Upload logo
                    </Button>
                    <Button variant="ghost" size="sm">
                      Remove
                    </Button>
                  </div>
                  <p className="text-xs text-[var(--rt-muted-fg)]">SVG or PNG, at least 256×256.</p>
                </div>

                <Separator />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="ws-name">
                      Workspace name
                    </label>
                    <Input id="ws-name" defaultValue="Northwind Labs" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="ws-slug">
                      Workspace slug
                    </label>
                    <Input id="ws-slug" defaultValue="northwind-labs" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="ws-email">
                      Billing email
                    </label>
                    <Input id="ws-email" type="email" defaultValue="billing@northwind.io" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-sm font-medium">Timezone</span>
                    <Select defaultValue="wat">
                      <SelectTrigger className="w-full" aria-label="Timezone">
                        <SelectValue placeholder="Select a timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="utc">UTC</SelectItem>
                        <SelectItem value="wat">WAT (UTC+1)</SelectItem>
                        <SelectItem value="cest">CEST (UTC+2)</SelectItem>
                        <SelectItem value="ist">IST (UTC+5:30)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="ws-about">
                    About
                  </label>
                  <Textarea
                    id="ws-about"
                    defaultValue="Platform team building the Raditail design system and the services behind it."
                  />
                  <p className="text-xs text-[var(--rt-muted-fg)]">
                    Plain text, up to 400 characters. Markdown is not rendered.
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-[var(--rt-radius-md)] bg-[var(--rt-muted-bg)] p-3">
                  <span className="flex flex-col">
                    <span className="text-sm font-medium text-[var(--rt-fg)]">Public profile</span>
                    <span className="text-xs text-[var(--rt-muted-fg)]">
                      Let anyone with the link view your component gallery.
                    </span>
                  </span>
                  <Switch checked={profilePublic} onCheckedChange={setProfilePublic} aria-label="Public profile" />
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    Workspace facts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  {[
                    { label: 'Members', value: '42' },
                    { label: 'Created', value: 'Mar 4, 2024' },
                    { label: 'Region', value: 'eu-west-1' },
                    { label: 'Plan', value: 'Enterprise' },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between">
                      <span className="text-[var(--rt-muted-fg)]">{row.label}</span>
                      <span className="font-medium">{row.value}</span>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex items-center gap-2">
                    <Badge colorScheme="success" variant="subtle">
                      <ShieldCheck className="h-3 w-3" />
                      SOC 2 Type II
                    </Badge>
                    <Badge variant="outline">GDPR</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <KeyRound className="h-4 w-4" />
                    API access
                  </CardTitle>
                  <CardDescription>Keys are scoped to this workspace.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--rt-muted-fg)]">Active keys</span>
                    <Badge variant="subtle" colorScheme="primary">
                      3
                    </Badge>
                  </div>
                  <Progress value={3 / 10 * 100} size="sm" />
                  <p className="text-xs text-[var(--rt-muted-fg)]">3 of 10 keys used on the Enterprise plan.</p>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full">
                        Create API key
                      </Button>
                    </DialogTrigger>
                    <DialogContent size="sm">
                      <DialogHeader>
                        <DialogTitle>Create an API key</DialogTitle>
                        <DialogDescription>
                          The secret is shown once. Store it in your secret manager.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-2">
                        <Input placeholder="Key name, e.g. ci-deploy" aria-label="Key name" readOnly />
                        <Checkbox label="Restrict to read-only scopes" />
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <div className="grid gap-4 xl:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BellRing className="h-4 w-4" />
                  Delivery preferences
                </CardTitle>
                <CardDescription>Where alerts land when something needs attention.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { id: 'failed-charge', label: 'Failed charges', detail: 'Email the billing owners immediately.' },
                  { id: 'seat-limit', label: 'Seat limit reached', detail: 'Notify admins at 90% capacity.' },
                  { id: 'new-member', label: 'New member joined', detail: 'Post to the #team Slack channel.' },
                  { id: 'weekly', label: 'Weekly digest', detail: 'Revenue and adoption summary on Mondays.' },
                ].map((rule) => (
                  <div
                    key={rule.id}
                    className="flex items-center justify-between rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-3"
                  >
                    <span className="flex flex-col pr-4">
                      <span className="text-sm font-medium text-[var(--rt-fg)]">{rule.label}</span>
                      <span className="text-xs text-[var(--rt-muted-fg)]">{rule.detail}</span>
                    </span>
                    <Switch
                      defaultChecked={rule.id !== 'weekly'}
                      aria-label={rule.label}
                      onCheckedChange={(checked) =>
                        toast({
                          title: `${rule.label} ${checked ? 'enabled' : 'disabled'}`,
                          colorScheme: checked ? 'success' : 'warning',
                        })
                      }
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Digest & quiet hours</CardTitle>
                <CardDescription>Fine-tune when summaries arrive.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <span className="text-sm font-medium">Digest frequency</span>
                  <RadioGroup value={digest} onValueChange={setDigest} className="gap-2">
                    {[
                      { value: 'realtime', label: 'Real time' },
                      { value: 'daily', label: 'Daily at 09:00' },
                      { value: 'weekly', label: 'Weekly on Monday' },
                    ].map((option) => (
                      <label
                        key={option.value}
                        htmlFor={`digest-${option.value}`}
                        className={cn(
                          'flex cursor-pointer items-center gap-3 rounded-[var(--rt-radius-md)] border p-3',
                          digest === option.value ? 'border-brand-500 bg-brand-500/5' : 'border-[var(--rt-border-color)]',
                        )}
                      >
                        <RadioGroupItem id={`digest-${option.value}`} value={option.value} />
                        <span className="text-sm text-[var(--rt-fg)]">{option.label}</span>
                      </label>
                    ))}
                  </RadioGroup>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Quiet hours start</span>
                    <span className="tabular-nums text-[var(--rt-muted-fg)]">{quietHours[0]}:00</span>
                  </div>
                  <Slider
                    value={quietHours}
                    min={18}
                    max={23}
                    step={1}
                    onValueChange={setQuietHours}
                    aria-label="Quiet hours start"
                  />
                  <p className="text-xs text-[var(--rt-muted-fg)]">
                    Non-critical notifications are held until 08:00.
                  </p>
                </div>

                <Separator />

                <div className="space-y-3">
                  <span className="text-sm font-medium">Channels</span>
                  <Checkbox id="ch-email" label="Email" defaultChecked />
                  <Checkbox id="ch-slack" label="Slack" defaultChecked />
                  <Checkbox id="ch-sms" label="SMS (Enterprise)" />
                  <Checkbox id="ch-webhook" label="Custom webhook" defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="permissions">
          <Card>
            <CardHeader className="flex-row items-start justify-between gap-4">
              <div className="space-y-1">
                <CardTitle>Role permissions</CardTitle>
                <CardDescription>Toggle a cell to override the default for that role.</CardDescription>
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm" icon={<ShieldCheck className="h-4 w-4" />}>
                    Reset to defaults
                  </Button>
                </TooltipTrigger>
                <TooltipContent content="Restore the recommended permission set" placement="bottom" />
              </Tooltip>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Permission</TableHead>
                    {roles.map((role) => (
                      <TableHead key={role} className="text-center">
                        {role}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {permissions.map((permission) => (
                    <TableRow key={permission.id}>
                      <TableCell>
                        <span className="flex flex-col">
                          <span className="text-sm font-medium">{permission.label}</span>
                          <span className="text-xs text-[var(--rt-muted-fg)]">{permission.detail}</span>
                        </span>
                      </TableCell>
                      {roles.map((role, index) => (
                        <TableCell key={role} className="text-center">
                          <Checkbox
                            wrapperClassName="justify-center"
                            checked={matrix[permission.label]?.[index] ?? false}
                            onCheckedChange={(value) => togglePermission(permission.label, index, value === true)}
                            labelProps={{ 'aria-label': `${permission.label} for ${role}` }}
                          />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing">
          <div className="grid gap-4 xl:grid-cols-3">
            <Card className="xl:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Plan
                </CardTitle>
                <CardDescription>Change plans at any time; proration is applied automatically.</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={plan} onValueChange={setPlan} className="grid gap-3 sm:grid-cols-3">
                  {plans.map((option) => (
                    <label
                      key={option.value}
                      htmlFor={`plan-${option.value}`}
                      className={cn(
                        'flex cursor-pointer flex-col gap-2 rounded-[var(--rt-radius-lg)] border p-4 transition-colors',
                        plan === option.value ? 'border-brand-500 bg-brand-500/5' : 'border-[var(--rt-border-color)]',
                      )}
                    >
                      <span className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-[var(--rt-fg)]">{option.name}</span>
                        <RadioGroupItem id={`plan-${option.value}`} value={option.value} />
                      </span>
                      <span className="text-xl font-semibold tracking-tight">
                        {option.price}
                        {option.price !== 'Custom' ? (
                          <span className="text-xs font-normal text-[var(--rt-muted-fg)]"> /mo</span>
                        ) : null}
                      </span>
                      <span className="text-xs text-[var(--rt-muted-fg)]">{option.detail}</span>
                      {option.value === 'enterprise' ? (
                        <Badge colorScheme="primary" variant="subtle" className="w-fit">
                          current
                        </Badge>
                      ) : null}
                    </label>
                  ))}
                </RadioGroup>

                <Separator className="my-5" />

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-4">
                    <p className="text-xs text-[var(--rt-muted-fg)]">Next invoice</p>
                    <p className="mt-1 text-lg font-semibold">$1,420.00</p>
                    <p className="text-xs text-[var(--rt-muted-fg)]">Oct 1, 2026</p>
                  </div>
                  <div className="rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-4">
                    <p className="text-xs text-[var(--rt-muted-fg)]">Seats</p>
                    <p className="mt-1 text-lg font-semibold">42 / 50</p>
                    <Progress value={84} size="sm" className="mt-2" />
                  </div>
                  <div className="rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-4">
                    <p className="text-xs text-[var(--rt-muted-fg)]">Payment method</p>
                    <p className="mt-1 flex items-center gap-2 text-lg font-semibold">
                      <CreditCard className="h-4 w-4" />
                      4242
                    </p>
                    <Button variant="ghost" size="sm" className="mt-1 h-7 px-2 text-xs">
                      Update
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Invoices</CardTitle>
                <CardDescription>Downloadable for seven years.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {invoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between gap-2 rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-3"
                  >
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate text-sm font-medium">{invoice.number}</span>
                      <span className="text-xs text-[var(--rt-muted-fg)]">
                        {invoice.date} · {invoice.amount}
                      </span>
                    </span>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          aria-label={`Download ${invoice.number}`}
                          icon={<Download className="h-4 w-4" />}
                          onClick={() => toast({ title: 'Download ready', description: `${invoice.number}.pdf` })}
                        />
                      </TooltipTrigger>
                      <TooltipContent content="Download PDF" placement="left" />
                    </Tooltip>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  View all invoices
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="danger">
          <Card className="border-[var(--rt-destructive-color)]/40">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[var(--rt-destructive-color)]">
                <AlertTriangle className="h-4 w-4" />
                Danger zone
              </CardTitle>
              <CardDescription>Actions here affect every member of the workspace.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-4">
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-[var(--rt-fg)]">Maintenance mode</span>
                  <span className="text-xs text-[var(--rt-muted-fg)]">
                    Show a holding page while you migrate data.
                  </span>
                </span>
                <Switch checked={maintenance} onCheckedChange={setMaintenance} aria-label="Maintenance mode" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-4">
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-[var(--rt-fg)]">Transfer ownership</span>
                  <span className="text-xs text-[var(--rt-muted-fg)]">
                    Move billing and admin rights to another member.
                  </span>
                </span>
                <Button variant="outline" size="sm">
                  Start transfer
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--rt-radius-md)] border border-[var(--rt-destructive-color)]/40 bg-[var(--rt-destructive-color)]/5 p-4">
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-[var(--rt-fg)]">Delete workspace</span>
                  <span className="text-xs text-[var(--rt-muted-fg)]">
                    Permanently removes 42 members, 446 workspaces and all audit history.
                  </span>
                </span>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button colorScheme="destructive" size="sm" icon={<Trash2 className="h-3.5 w-3.5" />}>
                      Delete workspace
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Northwind Labs?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This cannot be undone. Type the workspace slug in your ticketing system before
                        confirming so the deletion is audit-able.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        colorScheme="destructive"
                        onClick={() =>
                          toast({
                            title: 'Deletion scheduled',
                            description: 'You have 14 days to restore the workspace.',
                            colorScheme: 'destructive',
                          })
                        }
                      >
                        Delete permanently
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  )
}
