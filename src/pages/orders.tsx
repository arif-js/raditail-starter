import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  AlertTriangle,
  Banknote,
  CircleDollarSign,
  Clock,
  Copy,
  CreditCard,
  Download,
  MoreHorizontal,
  Printer,
  ReceiptText,
  RotateCcw,
  Search,
  Undo2,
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
  Button,
  Checkbox,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuTrigger,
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
  Slider,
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { PageHeader } from '../components/ui/page-header'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { currency, invoices, orders as seedOrders } from '../lib/data'
import type { Order, OrderStatus } from '../lib/data'
import { useToast } from '../theme/toast-context'

const statusColor: Record<OrderStatus, 'success' | 'warning' | 'destructive' | 'default'> = {
  paid: 'success',
  pending: 'warning',
  refunded: 'default',
  failed: 'destructive',
}

const tabs: { value: string; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'paid', label: 'Paid' },
  { value: 'pending', label: 'Pending' },
  { value: 'refunded', label: 'Refunded' },
  { value: 'failed', label: 'Failed' },
]

export function OrdersPage() {
  const { toast } = useToast()
  const [rows, setRows] = useState<Order[]>(seedOrders)
  const [query, setQuery] = useState('')
  const [refundTarget, setRefundTarget] = useState<Order | null>(null)
  const [refundAmount, setRefundAmount] = useState(0)
  const [refundReason, setRefundReason] = useState('customer-request')
  const [notifyCustomer, setNotifyCustomer] = useState(true)
  const [confirmed, setConfirmed] = useState(false)
  const [voidTarget, setVoidTarget] = useState<Order | null>(null)

  const totals = useMemo(() => {
    const collected = rows.filter((row) => row.status === 'paid').reduce((sum, row) => sum + row.amount, 0)
    const outstanding = rows.filter((row) => row.status === 'pending').reduce((sum, row) => sum + row.amount, 0)
    const refunded = rows.filter((row) => row.status === 'refunded').reduce((sum, row) => sum + row.amount, 0)
    const failed = rows.filter((row) => row.status === 'failed').reduce((sum, row) => sum + row.amount, 0)
    return { collected, outstanding, refunded, failed }
  }, [rows])

  const searched = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (term.length === 0) return rows
    return rows.filter(
      (row) =>
        row.customer.toLowerCase().includes(term) ||
        row.id.toLowerCase().includes(term) ||
        row.email.toLowerCase().includes(term),
    )
  }, [rows, query])

  function openRefund(order: Order) {
    setRefundTarget(order)
    setRefundAmount(order.amount)
    setConfirmed(false)
    setRefundReason('customer-request')
  }

  function submitRefund() {
    if (!refundTarget) return
    const target = refundTarget
    setRows((prev) =>
      prev.map((row) => (row.id === target.id ? { ...row, status: 'refunded' as OrderStatus } : row)),
    )
    setRefundTarget(null)
    toast({
      title: `Refunded ${currency(refundAmount)}`,
      description: `${target.id} · ${notifyCustomer ? 'customer notified' : 'no notification sent'}`,
      colorScheme: 'warning',
      action: {
        label: 'Undo',
        altText: 'Undo refund',
        onClick: () => setRows((prev) => prev.map((row) => (row.id === target.id ? target : row))),
      },
    })
  }

  function voidInvoice() {
    if (!voidTarget) return
    const target = voidTarget
    setRows((prev) => prev.filter((row) => row.id !== target.id))
    setVoidTarget(null)
    toast({ title: `${target.id} voided`, description: 'The invoice no longer appears in revenue.', colorScheme: 'destructive' })
  }

  function renderRows(items: Order[]) {
    if (items.length === 0) {
      return (
        <div className="flex flex-col items-center gap-2 p-10 text-center">
          <ReceiptText className="h-6 w-6 text-[var(--rt-muted-fg)]" />
          <p className="text-sm font-medium text-[var(--rt-fg)]">Nothing here</p>
          <p className="text-sm text-[var(--rt-muted-fg)]">No invoices match this view.</p>
        </div>
      )
    }

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((order) => (
            <ContextMenu key={order.id}>
              <ContextMenuTrigger asChild>
                <TableRow>
                  <TableCell>
                    <span className="flex items-center gap-2 font-medium">
                      {order.id}
                      <Badge variant="outline">{order.items} items</Badge>
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="flex flex-col">
                      <span className="text-sm font-medium text-[var(--rt-fg)]">{order.customer}</span>
                      <span className="text-xs text-[var(--rt-muted-fg)]">{order.email}</span>
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="flex items-center gap-2 text-sm text-[var(--rt-muted-fg)]">
                      <CreditCard className="h-3.5 w-3.5" />
                      {order.method}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm text-[var(--rt-muted-fg)]">{order.date}</TableCell>
                  <TableCell>
                    <Badge colorScheme={statusColor[order.status]} variant="subtle">
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium tabular-nums">
                    {currency(order.amount)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label={`Refund ${order.id}`}
                            icon={<RotateCcw className="h-4 w-4" />}
                            onClick={() => openRefund(order)}
                          />
                        </TooltipTrigger>
                        <TooltipContent content="Issue a refund" placement="top" />
                      </Tooltip>
                      <DropdownMenu
                        trigger={
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" aria-label={`More actions for ${order.id}`} icon={<MoreHorizontal className="h-4 w-4" />} />
                          </DropdownMenuTrigger>
                        }
                        menuItems={[
                          { label: 'View invoice' },
                          {
                            label: 'Download PDF',
                            onSelect: () => toast({ title: 'Download ready', description: `${order.id}.pdf` }),
                          },
                          {
                            label: 'Copy invoice ID',
                            onSelect: () => {
                              void navigator.clipboard?.writeText(order.id)
                              toast({ title: 'Copied', description: order.id })
                            },
                          },
                          { type: 'separator' },
                          { label: 'Issue refund', onSelect: () => openRefund(order) },
                          { label: 'Void invoice', onSelect: () => setVoidTarget(order) },
                        ]}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              </ContextMenuTrigger>

              <ContextMenuContent className="w-56">
                <ContextMenuItem onSelect={() => openRefund(order)}>
                  <Undo2 className="mr-2 h-4 w-4" />
                  Refund
                </ContextMenuItem>
                <ContextMenuItem>
                  <Printer className="mr-2 h-4 w-4" />
                  Print receipt
                </ContextMenuItem>
                <ContextMenuItem
                  onSelect={() => {
                    void navigator.clipboard?.writeText(order.id)
                    toast({ title: 'Copied', description: order.id })
                  }}
                >
                  <Copy className="mr-2 h-4 w-4" />
                  Copy ID
                  <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem className="text-[var(--rt-destructive-color)]" onSelect={() => setVoidTarget(order)}>
                  Void invoice
                </ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          ))}
        </TableBody>
      </Table>
    )
  }

  return (
    <>
      <PageHeader
        title="Orders"
        description="Invoices, payment status and refunds for the current billing period."
        actions={
          <>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" icon={<Clock className="h-4 w-4" />}>
                  Payout schedule
                </Button>
              </PopoverTrigger>
              <PopoverContent placement="bottom" className="w-80">
                <p className="text-sm font-semibold text-[var(--rt-fg)]">Next payouts</p>
                <Separator className="my-2" />
                <ul className="space-y-2 text-sm">
                  {[
                    { date: 'Sep 19, 2026', amount: 18400, state: 'Scheduled' },
                    { date: 'Sep 22, 2026', amount: 9600, state: 'In transit' },
                    { date: 'Sep 26, 2026', amount: 4200, state: 'Pending' },
                  ].map((payout) => (
                    <li key={payout.date} className="flex items-center justify-between gap-3">
                      <span className="text-[var(--rt-muted-fg)]">{payout.date}</span>
                      <span className="flex items-center gap-2">
                        <span className="font-medium tabular-nums">{currency(payout.amount)}</span>
                        <Badge variant="outline">{payout.state}</Badge>
                      </span>
                    </li>
                  ))}
                </ul>
                <Separator className="my-2" />
                <p className="text-xs text-[var(--rt-muted-fg)]">
                  Payouts settle to the account ending 4242.
                </p>
              </PopoverContent>
            </Popover>

            <Button
              colorScheme="primary"
              icon={<Download className="h-4 w-4" />}
              onClick={() => toast({ title: 'Export queued', description: 'We will email orders-2026-09.csv', colorScheme: 'primary' })}
            >
              Export
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryTile
          icon={<CircleDollarSign className="h-4 w-4" />}
          label="Collected"
          value={currency(totals.collected)}
          hint="Across 5 paid invoices"
          colorScheme="success"
        />
        <SummaryTile
          icon={<Clock className="h-4 w-4" />}
          label="Outstanding"
          value={currency(totals.outstanding)}
          hint="2 invoices awaiting payment"
          colorScheme="warning"
        />
        <SummaryTile
          icon={<RotateCcw className="h-4 w-4" />}
          label="Refunded"
          value={currency(totals.refunded)}
          hint="1 refund this period"
          colorScheme="default"
        />
        <SummaryTile
          icon={<AlertTriangle className="h-4 w-4" />}
          label="Failed"
          value={currency(totals.failed)}
          hint="Retry scheduled in 2 days"
          colorScheme="destructive"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div className="space-y-1">
              <CardTitle>Invoice ledger</CardTitle>
              <CardDescription>Right-click any row for quick actions.</CardDescription>
            </div>
            <div className="relative w-56">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--rt-muted-fg)]" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search invoices…"
                className="pl-9"
                aria-label="Search invoices"
              />
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all">
              <TabsList>
                {tabs.map((tab) => (
                  <TabsTrigger key={tab.value} value={tab.value}>
                    {tab.label}
                    {tab.value !== 'all' ? (
                      <span className="ml-2 text-xs text-[var(--rt-muted-fg)]">
                        {searched.filter((row) => row.status === tab.value).length}
                      </span>
                    ) : null}
                  </TabsTrigger>
                ))}
              </TabsList>

              {tabs.map((tab) => (
                <TabsContent key={tab.value} value={tab.value}>
                  {renderRows(
                    tab.value === 'all'
                      ? searched
                      : searched.filter((row) => row.status === tab.value),
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Collection rate</CardTitle>
              <CardDescription>Share of invoices settled on time.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-end gap-2">
                <span className="text-3xl font-semibold tracking-tight">94%</span>
                <Badge colorScheme="success">+3.2 pts</Badge>
              </div>
              <Progress value={94} />
              <Separator />
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-[var(--rt-muted-fg)]">
                  <Banknote className="h-4 w-4" />
                  Dunning retries
                </span>
                <Badge variant="outline">enabled</Badge>
              </div>
              <p className="text-xs text-[var(--rt-muted-fg)]">
                Failed charges retry three times over seven days before the invoice is voided.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent invoices</CardTitle>
              <CardDescription>Billing history for this workspace.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 pb-5">
              <ScrollArea className="h-64">
                <ul className="space-y-1 px-5">
                  {invoices.map((invoice) => (
                    <li
                      key={invoice.id}
                      className="flex items-center justify-between gap-3 rounded-[var(--rt-radius-md)] p-2 transition-colors hover:bg-[var(--rt-muted-bg)]"
                    >
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate text-sm font-medium text-[var(--rt-fg)]">{invoice.number}</span>
                        <span className="text-xs text-[var(--rt-muted-fg)]">{invoice.date}</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="text-sm tabular-nums">{invoice.amount}</span>
                        <Badge
                          colorScheme={
                            invoice.status === 'Paid'
                              ? 'success'
                              : invoice.status === 'Open'
                                ? 'warning'
                                : 'destructive'
                          }
                          variant="subtle"
                        >
                          {invoice.status}
                        </Badge>
                      </span>
                    </li>
                  ))}
                </ul>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={refundTarget !== null} onOpenChange={(open) => !open && setRefundTarget(null)}>
        <DialogContent
          size="md"
          footer={
            <>
              <Button variant="ghost" onClick={() => setRefundTarget(null)}>
                Cancel
              </Button>
              <Button colorScheme="destructive" disabled={!confirmed} onClick={submitRefund}>
                Refund {currency(refundAmount)}
              </Button>
            </>
          }
        >
          <DialogHeader>
            <DialogTitle>Refund {refundTarget?.id}</DialogTitle>
            <DialogDescription>
              {refundTarget?.customer} was charged {refundTarget ? currency(refundTarget.amount) : ''} on{' '}
              {refundTarget?.date}. Choose how much to return.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-2">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Refund amount</span>
                <span className="tabular-nums text-[var(--rt-muted-fg)]">
                  {currency(refundAmount)} of {refundTarget ? currency(refundTarget.amount) : currency(0)}
                </span>
              </div>
              <Slider
                value={[refundAmount]}
                min={0}
                max={refundTarget?.amount ?? 100}
                step={10}
                onValueChange={(value) => setRefundAmount(value[0] ?? 0)}
                aria-label="Refund amount"
              />
              <div className="flex justify-between text-xs text-[var(--rt-muted-fg)]">
                <span>Partial</span>
                <span>Full refund</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="refund-reason">
                Reason
              </label>
              <Select value={refundReason} onValueChange={setRefundReason}>
                <SelectTrigger id="refund-reason" className="w-full" aria-label="Refund reason">
                  <SelectValue placeholder="Pick a reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="customer-request">Customer request</SelectItem>
                  <SelectItem value="duplicate">Duplicate charge</SelectItem>
                  <SelectItem value="fraud">Suspected fraud</SelectItem>
                  <SelectItem value="service-issue">Service issue</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between rounded-[var(--rt-radius-md)] bg-[var(--rt-muted-bg)] p-3">
              <span className="flex flex-col">
                <span className="text-sm font-medium text-[var(--rt-fg)]">Email the customer</span>
                <span className="text-xs text-[var(--rt-muted-fg)]">Includes the refund reference number.</span>
              </span>
              <Switch checked={notifyCustomer} onCheckedChange={setNotifyCustomer} aria-label="Notify customer" />
            </div>

            <Checkbox
              id="confirm-refund"
              checked={confirmed}
              onCheckedChange={(checked) => setConfirmed(checked === true)}
              label="I understand refunds cannot be reversed after 24 hours."
            />
          </div>
        </DialogContent>
      </Dialog>

      <AlertDialog open={voidTarget !== null} onOpenChange={(open) => !open && setVoidTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Void {voidTarget?.id}?</AlertDialogTitle>
            <AlertDialogDescription>
              Voiding removes the invoice from revenue reports. {voidTarget?.customer} keeps access until the
              period ends.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="outline">Keep invoice</AlertDialogCancel>
            <AlertDialogAction colorScheme="destructive" onClick={voidInvoice}>
              Void invoice
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

function SummaryTile({
  icon,
  label,
  value,
  hint,
  colorScheme,
}: {
  icon: ReactNode
  label: string
  value: string
  hint: string
  colorScheme: 'default' | 'success' | 'warning' | 'destructive'
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[var(--rt-muted-fg)]">{label}</span>
        <Badge colorScheme={colorScheme} variant="subtle">
          {icon}
        </Badge>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-[var(--rt-muted-fg)]">{hint}</p>
    </Card>
  )
}
