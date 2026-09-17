import { useMemo, useState } from 'react'
import {
  Check,
  ClipboardCopy,
  Database,
  Download,
  FileJson,
  Filter,
  Lock,
  Search,
  ShieldAlert,
} from 'lucide-react'
import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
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
  Progress,
  ScrollArea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  ToggleGroup,
  ToggleGroupItem,
} from 'raditail'
import { Badge } from '../components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { PageHeader } from '../components/ui/page-header'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { auditLog } from '../lib/data'
import type { AuditEntry } from '../lib/data'
import { useToast } from '../theme/toast-context'

const severity: Record<string, 'default' | 'success' | 'warning' | 'destructive'> = {
  'apikey.rotated': 'warning',
  'member.suspended': 'destructive',
  'sso.enabled': 'success',
  'invoice.refunded': 'default',
}

export function AuditPage() {
  const { toast } = useToast()
  const [query, setQuery] = useState('')
  const [actor, setActor] = useState('all')
  const [range, setRange] = useState('7d')
  const [selected, setSelected] = useState<AuditEntry | null>(null)

  const actors = useMemo(
    () => Array.from(new Set(auditLog.map((entry) => entry.actor))),
    [],
  )

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase()
    return auditLog.filter((entry) => {
      const matchesTerm =
        term.length === 0 ||
        entry.event.toLowerCase().includes(term) ||
        entry.actor.toLowerCase().includes(term) ||
        entry.ip.includes(term)
      const matchesActor = actor === 'all' || entry.actor === actor
      return matchesTerm && matchesActor
    })
  }, [query, actor])

  function copyEntry(entry: AuditEntry) {
    void navigator.clipboard?.writeText(JSON.stringify(entry, null, 2))
    toast({ title: 'Event copied', description: 'JSON payload is on the clipboard.' })
  }

  return (
    <>
      <PageHeader
        title="Audit log"
        description="Every privileged change in the workspace, retained for 90 days on the Enterprise plan."
        actions={
          <>
            <DropdownMenu
              trigger={
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" icon={<Download className="h-4 w-4" />}>
                    Export
                  </Button>
                </DropdownMenuTrigger>
              }
              menuItems={[
                { label: 'CSV for the current view' },
                { label: 'JSON with full payloads' },
                { type: 'separator' },
                { label: 'Send to S3 bucket' },
                { label: 'Schedule weekly export' },
              ]}
            />
            <Button
              colorScheme="primary"
              onClick={() => toast({ title: 'Audit snapshot created', description: 'Available for download for 24 hours.', colorScheme: 'primary' })}
            >
              Create snapshot
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="p-5">
          <span className="text-sm font-medium text-[var(--rt-muted-fg)]">Events today</span>
          <p className="mt-3 text-2xl font-semibold tracking-tight">312</p>
          <p className="mt-1 text-xs text-[var(--rt-muted-fg)]">18 privileged changes</p>
        </Card>
        <Card className="p-5">
          <span className="text-sm font-medium text-[var(--rt-muted-fg)]">Retention</span>
          <p className="mt-3 text-2xl font-semibold tracking-tight">90 days</p>
          <Progress value={64} size="sm" className="mt-3" />
        </Card>
        <Card className="p-5">
          <span className="text-sm font-medium text-[var(--rt-muted-fg)]">Export sinks</span>
          <p className="mt-3 text-2xl font-semibold tracking-tight">2</p>
          <p className="mt-1 text-xs text-[var(--rt-muted-fg)]">S3 · Datadog</p>
        </Card>
        <Card className="p-5">
          <span className="text-sm font-medium text-[var(--rt-muted-fg)]">Integrity</span>
          <p className="mt-3 flex items-center gap-2 text-2xl font-semibold tracking-tight">
            <Check className="h-5 w-5 text-[var(--rt-success-color)]" />
            Verified
          </p>
          <p className="mt-1 text-xs text-[var(--rt-muted-fg)]">Hash chain intact</p>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <CardTitle>Workspace events</CardTitle>
            <CardDescription>Right-click a row to copy the raw payload.</CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ToggleGroup
              type="single"
              value={range}
              onValueChange={(value) => value && setRange(value)}
              aria-label="Time range"
              className="gap-1 rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-1"
            >
              <ToggleGroupItem value="24h" className="data-[state=on]:bg-brand-600 data-[state=on]:text-white">
                24h
              </ToggleGroupItem>
              <ToggleGroupItem value="7d" className="data-[state=on]:bg-brand-600 data-[state=on]:text-white">
                7d
              </ToggleGroupItem>
              <ToggleGroupItem value="30d" className="data-[state=on]:bg-brand-600 data-[state=on]:text-white">
                30d
              </ToggleGroupItem>
            </ToggleGroup>
            <Select value={actor} onValueChange={setActor}>
              <SelectTrigger className="w-52" aria-label="Filter by actor">
                <SelectValue placeholder="Actor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All actors</SelectItem>
                {actors.map((value) => (
                  <SelectItem key={value} value={value}>
                    {value}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="relative w-56">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--rt-muted-fg)]" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search events…"
                className="pl-9"
                aria-label="Search audit events"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">
              <Filter className="h-3 w-3" />
              {rows.length} events
            </Badge>
            <Badge variant="subtle" colorScheme="primary">
              <Lock className="h-3 w-3" />
              Immutable
            </Badge>
            <Badge variant="subtle" colorScheme="warning">
              <ShieldAlert className="h-3 w-3" />
              {range} window
            </Badge>
          </div>

          {rows.length === 0 ? (
            <p className="p-10 text-center text-sm text-[var(--rt-muted-fg)]">
              No events match the current filters.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead>Actor</TableHead>
                  <TableHead>Source IP</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead className="text-right">Payload</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((entry) => (
                  <ContextMenu key={entry.id}>
                    <ContextMenuTrigger asChild>
                      <TableRow>
                        <TableCell>
                          <span className="flex items-center gap-2">
                            <Badge colorScheme={severity[entry.event] ?? 'default'} variant="subtle">
                              {entry.event}
                            </Badge>
                          </span>
                        </TableCell>
                        <TableCell className="text-sm">{entry.actor}</TableCell>
                        <TableCell>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="cursor-help font-mono text-xs text-[var(--rt-muted-fg)]">
                                {entry.ip}
                              </span>
                            </TooltipTrigger>
                            <TooltipContent content={`Origin address ${entry.ip}`} placement="top" />
                          </Tooltip>
                        </TableCell>
                        <TableCell className="text-sm text-[var(--rt-muted-fg)]">{entry.time}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            icon={<FileJson className="h-4 w-4" />}
                            onClick={() => setSelected(entry)}
                          >
                            Inspect
                          </Button>
                        </TableCell>
                      </TableRow>
                    </ContextMenuTrigger>
                    <ContextMenuContent className="w-60">
                      <ContextMenuLabel inset>{entry.event}</ContextMenuLabel>
                      <ContextMenuSeparator />
                      <ContextMenuItem inset onSelect={() => setSelected(entry)}>
                        <FileJson className="mr-2 h-4 w-4" />
                        Inspect payload
                      </ContextMenuItem>
                      <ContextMenuItem inset onSelect={() => copyEntry(entry)}>
                        <ClipboardCopy className="mr-2 h-4 w-4" />
                        Copy JSON
                        <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                      </ContextMenuItem>
                      <ContextMenuItem inset onSelect={() => setActor(entry.actor)}>
                        <Filter className="mr-2 h-4 w-4" />
                        Show only this actor
                      </ContextMenuItem>
                    </ContextMenuContent>
                  </ContextMenu>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent
          size="lg"
          footer={
            <>
              <Button variant="outline" onClick={() => setSelected(null)}>
                Close
              </Button>
              <Button
                colorScheme="primary"
                icon={<ClipboardCopy className="h-4 w-4" />}
                onClick={() => selected && copyEntry(selected)}
              >
                Copy payload
              </Button>
            </>
          }
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Database className="h-4 w-4" />
              {selected?.event}
            </DialogTitle>
            <DialogDescription>
              {selected?.actor} · {selected?.ip} · {selected?.time}
            </DialogDescription>
          </DialogHeader>
          <Separator />
          <ScrollArea className="h-72">
            <pre className="pr-3 font-mono text-xs leading-relaxed text-[var(--rt-fg)]">
              {JSON.stringify(
                {
                  id: selected?.id,
                  event: selected?.event,
                  actor: selected?.actor,
                  source_ip: selected?.ip,
                  occurred_at: selected?.time,
                  workspace: 'northwind-labs',
                  request: {
                    method: 'POST',
                    path: `/v1/${selected?.event.split('.')[0] ?? 'events'}`,
                    user_agent: 'raditail-admin/0.2.1',
                  },
                  changes: {
                    before: { state: 'active' },
                    after: { state: 'updated' },
                  },
                },
                null,
                2,
              )}
            </pre>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  )
}
