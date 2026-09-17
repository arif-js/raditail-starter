import { useState } from 'react'
import {
  Activity,
  BookOpen,
  ChevronDown,
  CircleCheck,
  CircleSlash,
  Globe,
  KeyRound,
  Plus,
  RefreshCw,
  ShieldCheck,
  Webhook,
} from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Checkbox,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  ScrollArea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Switch,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  cn,
} from 'raditail'
import { Badge } from '../components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { PageHeader } from '../components/ui/page-header'
import { faqs, integrations as seedIntegrations } from '../lib/data'
import type { Integration } from '../lib/data'
import { useToast } from '../theme/toast-context'

const deliveries = [
  { id: 'wh_9f2', event: 'invoice.paid', target: 'https://api.northwind.io/hooks/stripe', status: 'success', code: 200, time: '2m ago' },
  { id: 'wh_9f1', event: 'customer.created', target: 'https://api.northwind.io/hooks/crm', status: 'success', code: 201, time: '14m ago' },
  { id: 'wh_9f0', event: 'charge.failed', target: 'https://api.northwind.io/hooks/slack', status: 'failed', code: 502, time: '1h ago' },
  { id: 'wh_9ef', event: 'member.invited', target: 'https://api.northwind.io/hooks/segment', status: 'success', code: 200, time: '3h ago' },
  { id: 'wh_9ee', event: 'subscription.updated', target: 'https://api.northwind.io/hooks/datadog', status: 'pending', code: 0, time: '4h ago' },
]

export function IntegrationsPage() {
  const { toast } = useToast()
  const [items, setItems] = useState<Integration[]>(seedIntegrations)
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [signing, setSigning] = useState(true)
  const [retries, setRetries] = useState(true)
  const [tolerance, setTolerance] = useState('5m')

  function toggle(integration: Integration, enabled: boolean) {
    setItems((prev) => prev.map((item) => (item.id === integration.id ? { ...item, enabled } : item)))
    toast({
      title: `${integration.name} ${enabled ? 'connected' : 'disconnected'}`,
      description: enabled ? 'Initial sync started in the background.' : 'Stored credentials were kept.',
      colorScheme: enabled ? 'success' : 'warning',
    })
  }

  const active = items.filter((item) => item.enabled).length

  return (
    <>
      <PageHeader
        title="Integrations"
        description="Connect the tools your team already uses and keep delivery healthy."
        actions={
          <>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" icon={<BookOpen className="h-4 w-4" />}>
                  Webhook docs
                </Button>
              </PopoverTrigger>
              <PopoverContent placement="bottom" className="w-80">
                <p className="text-sm font-semibold text-[var(--rt-fg)]">Signature verification</p>
                <p className="mt-1 text-sm text-[var(--rt-muted-fg)]">
                  Every request carries an <code className="rounded bg-[var(--rt-muted-bg)] px-1">X-Raditail-Signature</code>{' '}
                  header. Verify it with the endpoint secret before trusting the payload.
                </p>
                <Separator className="my-3" />
                <ul className="space-y-2 text-xs text-[var(--rt-muted-fg)]">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    HMAC-SHA256 over the raw body
                  </li>
                  <li className="flex items-center gap-2">
                    <RefreshCw className="h-3.5 w-3.5" />
                    Automatic retries with backoff
                  </li>
                </ul>
              </PopoverContent>
            </Popover>

            <Dialog>
              <DialogTrigger asChild>
                <Button colorScheme="primary" icon={<Plus className="h-4 w-4" />}>
                  Add integration
                </Button>
              </DialogTrigger>
              <DialogContent
                size="md"
                footer={
                  <>
                    <Button variant="ghost">Cancel</Button>
                    <Button
                      colorScheme="primary"
                      onClick={() =>
                        toast({ title: 'Integration event queued', description: 'Finish setup in the provider portal.', colorScheme: 'primary' })
                      }
                    >
                      Continue
                    </Button>
                  </>
                }
              >
                <DialogHeader>
                  <DialogTitle>Add an integration</DialogTitle>
                  <DialogDescription>
                    Pick a provider, then paste the credentials from its dashboard.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-2">
                  <div className="space-y-2">
                    <span className="text-sm font-medium">Provider</span>
                    <Select defaultValue="linear">
                      <SelectTrigger className="w-full" aria-label="Provider">
                        <SelectValue placeholder="Choose a provider" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="linear">Linear</SelectItem>
                        <SelectItem value="github">GitHub</SelectItem>
                        <SelectItem value="pagerduty">PagerDuty</SelectItem>
                        <SelectItem value="snowflake">Snowflake</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="add-key">
                      API key
                    </label>
                    <Input id="add-key" type="password" placeholder="sk_live_…" />
                  </div>
                  <Checkbox
                    id="add-scopes"
                    label="Request read and write scopes"
                    defaultChecked
                  />
                </div>
              </DialogContent>
            </Dialog>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--rt-muted-fg)]">Connected</span>
            <Badge colorScheme="success" variant="subtle">
              <CircleCheck className="h-3 w-3" />
              healthy
            </Badge>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight">
            {active} of {items.length}
          </p>
          <Progress value={(active / items.length) * 100} size="sm" className="mt-3" />
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--rt-muted-fg)]">Delivery rate</span>
            <Badge variant="outline">24h</Badge>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight">99.4%</p>
          <p className="mt-1 text-xs text-[var(--rt-muted-fg)]">3 retries in the last hour</p>
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--rt-muted-fg)]">p95 delivery</span>
            <Badge colorScheme="primary" variant="subtle">
              <Activity className="h-3 w-3" />
              live
            </Badge>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight">412ms</p>
          <p className="mt-1 text-xs text-[var(--rt-muted-fg)]">Budget 800ms</p>
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--rt-muted-fg)]">Signing keys</span>
            <Badge colorScheme="warning" variant="subtle">
              1 rotating
            </Badge>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight">2</p>
          <p className="mt-1 text-xs text-[var(--rt-muted-fg)]">Rotated 6 days ago</p>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="grid gap-4 sm:grid-cols-2 xl:col-span-2">
          {items.map((integration) => (
            <Card key={integration.id} className="flex flex-col">
              <CardHeader className="flex-row items-start justify-between gap-3">
                <div className="space-y-1">
                  <CardTitle className="flex items-center gap-2">
                    {integration.name}
                    {integration.enabled ? (
                      <Badge colorScheme="success" variant="subtle">
                        on
                      </Badge>
                    ) : (
                      <Badge variant="outline">off</Badge>
                    )}
                  </CardTitle>
                  <CardDescription>{integration.detail}</CardDescription>
                </div>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span>
                      <Switch
                        checked={integration.enabled}
                        onCheckedChange={(checked) => toggle(integration, checked)}
                        aria-label={`Toggle ${integration.name}`}
                      />
                    </span>
                  </TooltipTrigger>
                  <TooltipContent
                    content={integration.enabled ? 'Disconnect integration' : 'Connect integration'}
                    placement="top"
                  />
                </Tooltip>
              </CardHeader>
              <CardContent className="mt-auto space-y-3">
                <Separator />
                <div className="flex items-center justify-between text-xs text-[var(--rt-muted-fg)]">
                  <span className="flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5" />
                    {integration.enabled ? 'Syncing every 15 minutes' : 'Not scheduled'}
                  </span>
                  <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                    Configure
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Delivery log</CardTitle>
            <CardDescription>Most recent webhook attempts.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-80">
              <ul className="space-y-2 pr-2">
                {deliveries.map((delivery) => (
                  <li
                    key={delivery.id}
                    className="rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 font-mono text-xs text-[var(--rt-fg)]">
                        <Webhook className="h-3.5 w-3.5" />
                        {delivery.event}
                      </span>
                      <Badge
                        colorScheme={
                          delivery.status === 'success'
                            ? 'success'
                            : delivery.status === 'failed'
                              ? 'destructive'
                              : 'warning'
                        }
                        variant="subtle"
                      >
                        {delivery.code || delivery.status}
                      </Badge>
                    </div>
                    <p className="mt-2 truncate text-xs text-[var(--rt-muted-fg)]">{delivery.target}</p>
                    <p className="mt-1 text-xs text-[var(--rt-muted-fg)]">{delivery.time}</p>
                  </li>
                ))}
              </ul>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <Collapsible open={advancedOpen} onOpenChange={setAdvancedOpen}>
            <CardHeader className="flex-row items-start justify-between gap-3">
              <div className="space-y-1">
                <CardTitle>Advanced delivery settings</CardTitle>
                <CardDescription>Retries, signing and payload rules.</CardDescription>
              </div>
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Toggle advanced settings"
                  icon={<ChevronDown className={cn('h-4 w-4 transition-transform', advancedOpen && 'rotate-180')} />}
                />
              </CollapsibleTrigger>
            </CardHeader>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-3">
                  <span className="flex flex-col">
                    <span className="text-sm font-medium text-[var(--rt-fg)]">Sign payloads</span>
                    <span className="text-xs text-[var(--rt-muted-fg)]">Sign every request with the endpoint secret.</span>
                  </span>
                  <Switch checked={signing} onCheckedChange={setSigning} aria-label="Sign payloads" />
                </div>
                <div className="flex items-center justify-between rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-3">
                  <span className="flex flex-col">
                    <span className="text-sm font-medium text-[var(--rt-fg)]">Automatic retries</span>
                    <span className="text-xs text-[var(--rt-muted-fg)]">Three attempts with exponential backoff.</span>
                  </span>
                  <Switch checked={retries} onCheckedChange={setRetries} aria-label="Automatic retries" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="tolerance">
                    Timestamp tolerance
                  </label>
                  <Select value={tolerance} onValueChange={setTolerance}>
                    <SelectTrigger id="tolerance" className="w-full" aria-label="Timestamp tolerance">
                      <SelectValue placeholder="Tolerance" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1m">1 minute</SelectItem>
                      <SelectItem value="5m">5 minutes</SelectItem>
                      <SelectItem value="15m">15 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-[var(--rt-muted-fg)]">
                    Requests older than the tolerance window are rejected with a 401.
                  </p>
                </div>
                <Separator />
                <div className="flex flex-wrap gap-2">
                  <Button
                    colorScheme="primary"
                    size="sm"
                    icon={<KeyRound className="h-3.5 w-3.5" />}
                    onClick={() => toast({ title: 'Secret rotated', description: 'Update your endpoint configuration.', colorScheme: 'primary' })}
                  >
                    Rotate secret
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={<RefreshCw className="h-3.5 w-3.5" />}
                    onClick={() => toast({ title: 'Test event sent', description: 'Check the delivery log for the result.' })}
                  >
                    Send test event
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<CircleSlash className="h-3.5 w-3.5" />}
                    onClick={() => toast({ title: 'Delivery paused', colorScheme: 'warning' })}
                  >
                    Pause delivery
                  </Button>
                </div>
              </CardContent>
            </CollapsibleContent>
          </Collapsible>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Setup questions</CardTitle>
            <CardDescription>The details teams ask about most.</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible defaultValue="f1">
              {faqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>
                    <p className="pb-4 text-sm text-[var(--rt-muted-fg)]">{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
