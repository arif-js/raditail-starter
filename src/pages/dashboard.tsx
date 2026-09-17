import { useState } from 'react'
import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  Download,
  Filter,
  MoreHorizontal,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  TrendingUp,
  Zap,
} from 'lucide-react'
import {
  Avatar,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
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
import { AreaChart } from '../components/charts/area-chart'
import { BarList } from '../components/charts/bar-list'
import { Donut } from '../components/charts/donut'
import type { DonutSegment } from '../components/charts/donut'
import { Badge } from '../components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { PageHeader, SectionHeading } from '../components/ui/page-header'
import { StatCard } from '../components/ui/stat-card'
import { activity, channels, currency, initialTasks, metrics, revenueSeries, team } from '../lib/data'
import { useToast } from '../theme/toast-context'

const planMix: DonutSegment[] = [
  { label: 'Enterprise', value: 42, tone: 'brand' },
  { label: 'Team', value: 68, tone: 'success' },
  { label: 'Pro', value: 124, tone: 'warning' },
  { label: 'Free', value: 212, tone: 'secondary' },
]

const toneColor: Record<string, 'default' | 'success' | 'warning' | 'destructive'> = {
  default: 'default',
  success: 'success',
  warning: 'warning',
  destructive: 'destructive',
}

export function DashboardPage() {
  const { toast } = useToast()
  const [period, setPeriod] = useState('12m')
  const [showTarget, setShowTarget] = useState(true)
  const [segment, setSegment] = useState('all')
  const [tasks, setTasks] = useState(initialTasks)
  const [reportOpen, setReportOpen] = useState(false)

  const done = tasks.filter((task) => task.done).length

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Revenue, adoption and service health for the Northwind Labs workspace."
        actions={
          <>
            <ToggleGroup
              type="single"
              value={period}
              onValueChange={(value) => value && setPeriod(value)}
              aria-label="Reporting period"
              className="gap-1 rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-1"
            >
              <ToggleGroupItem value="7d" className="data-[state=on]:bg-brand-600 data-[state=on]:text-white">
                7d
              </ToggleGroupItem>
              <ToggleGroupItem value="30d" className="data-[state=on]:bg-brand-600 data-[state=on]:text-white">
                30d
              </ToggleGroupItem>
              <ToggleGroupItem value="12m" className="data-[state=on]:bg-brand-600 data-[state=on]:text-white">
                12m
              </ToggleGroupItem>
            </ToggleGroup>

            <DropdownMenu
              trigger={
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" icon={<SlidersHorizontal className="h-4 w-4" />}>
                    View
                  </Button>
                </DropdownMenuTrigger>
              }
            >
              <DropdownMenuContent alignment="right" className="w-56 p-2">
                <Select value={segment} onValueChange={setSegment}>
                  <SelectTrigger className="w-full" size="sm" aria-label="Customer segment">
                    <SelectValue placeholder="Segment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All customers</SelectItem>
                    <SelectItem value="enterprise">Enterprise</SelectItem>
                    <SelectItem value="team">Team</SelectItem>
                    <SelectItem value="self-serve">Self serve</SelectItem>
                  </SelectContent>
                </Select>
                <Separator className="my-2" />
                <Checkbox
                  label="Show target line"
                  checked={showTarget}
                  onCheckedChange={(checked) => setShowTarget(checked === true)}
                />
              </DropdownMenuContent>
            </DropdownMenu>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  aria-label="Refresh data"
                  onClick={() => toast({ title: 'Data refreshed', description: 'Metrics updated just now.', colorScheme: 'success' })}
                  icon={<RefreshCw className="h-4 w-4" />}
                />
              </TooltipTrigger>
              <TooltipContent content="Refresh metrics" placement="bottom" />
            </Tooltip>

            <Dialog open={reportOpen} onOpenChange={setReportOpen}>
              <DialogTrigger asChild>
                <Button colorScheme="primary" icon={<Plus className="h-4 w-4" />}>
                  New report
                </Button>
              </DialogTrigger>
              <DialogContent
                size="md"
                footer={
                  <>
                    <Button variant="ghost" onClick={() => setReportOpen(false)}>
                      Cancel
                    </Button>
                    <Button
                      colorScheme="primary"
                      onClick={() => {
                        setReportOpen(false)
                        toast({
                          title: 'Report scheduled',
                          description: 'We will email the first run tomorrow at 09:00.',
                          colorScheme: 'primary',
                          action: { label: 'Undo', altText: 'Undo scheduling', onClick: () => undefined },
                        })
                      }}
                    >
                      Schedule report
                    </Button>
                  </>
                }
              >
                <DialogHeader>
                  <DialogTitle>Schedule a report</DialogTitle>
                  <DialogDescription>
                    Reports are delivered as CSV and stay available in the audit log for 90 days.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="report-name">
                      Report name
                    </label>
                    <Input id="report-name" defaultValue="Monthly revenue summary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="report-frequency">
                      Frequency
                    </label>
                    <Select defaultValue="monthly">
                      <SelectTrigger id="report-frequency" className="w-full" aria-label="Frequency">
                        <SelectValue placeholder="Choose frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="subtle" colorScheme="primary">
            <Zap className="h-3 w-3" />
            Live data
          </Badge>
          <Badge variant="outline">
            <CalendarClock className="h-3 w-3" />
            Updated 4 minutes ago
          </Badge>
          <Badge variant="subtle" colorScheme="success">
            All systems operational
          </Badge>
        </div>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <StatCard
            key={metric.id}
            metric={metric}
            footer={
              <div className="flex items-center justify-between text-xs text-[var(--rt-muted-fg)]">
                <span>Rolling {period}</span>
                <Button variant="ghost" size="sm" className="h-7 px-2 text-xs" icon={<ArrowUpRight className="h-3 w-3" />} iconPosition="right">
                  Details
                </Button>
              </div>
            }
          />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div className="space-y-1">
              <CardTitle>Revenue against target</CardTitle>
              <CardDescription>
                Monthly recurring revenue in thousands, with the {showTarget ? 'finance target' : 'target hidden'}.
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge colorScheme="success">
                <TrendingUp className="h-3 w-3" />
                +12.4%
              </Badge>
              <Button
                variant="outline"
                size="sm"
                icon={<Download className="h-3.5 w-3.5" />}
                onClick={() => toast({ title: 'Export started', description: 'revenue-2026-09.csv' })}
              >
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <AreaChart data={showTarget ? revenueSeries : revenueSeries.map((point) => ({ ...point, target: point.revenue }))} />
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[var(--rt-muted-fg)]">
              <span className="flex items-center gap-2">
                <span className="h-2 w-6 rounded-full bg-brand-600" />
                Revenue
              </span>
              {showTarget ? (
                <span className="flex items-center gap-2">
                  <span className="h-0.5 w-6 rounded-full bg-[var(--rt-muted-foreground)]" />
                  Target
                </span>
              ) : null}
              <span className="ml-auto">Values in USD thousands</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Plan mix</CardTitle>
            <CardDescription>446 workspaces across four plans.</CardDescription>
          </CardHeader>
          <CardContent>
            <Donut segments={planMix} centerLabel="446" />
            <Separator className="my-5" />
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--rt-muted-fg)]">Enterprise ARR</span>
                <span className="font-medium">{currency(184000)}</span>
              </div>
              <Progress value={72} size="sm" />
              <p className="text-xs text-[var(--rt-muted-fg)]">72% of the annual target reached.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Acquisition channels</CardTitle>
            <CardDescription>Sessions by first touch, last 30 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <BarList data={channels} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div className="space-y-1">
              <CardTitle>Recent activity</CardTitle>
              <CardDescription>What changed in the workspace.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" icon={<Filter className="h-3.5 w-3.5" />} aria-label="Filter activity" />
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-72">
              <ol className="flex flex-col gap-4 pr-3">
                {activity.map((item) => {
                  const member = team.find((person) => person.name === item.actor)
                  return (
                    <li key={item.id} className="flex gap-3">
                      <HoverCard>
                        <HoverCardTrigger asChild>
                          <span className="cursor-pointer">
                            <Avatar
                              initials={item.actor
                                .split(' ')
                                .map((part) => part[0])
                                .join('')
                                .slice(0, 2)}
                              className="h-8 w-8"
                            />
                          </span>
                        </HoverCardTrigger>
                        <HoverCardContent placement="right" className="w-64">
                          <p className="text-sm font-semibold text-[var(--rt-fg)]">{item.actor}</p>
                          <p className="text-xs text-[var(--rt-muted-fg)]">
                            {member?.role ?? 'Automation'} · {member?.timezone ?? 'System account'}
                          </p>
                          <Separator className="my-2" />
                          <p className="text-xs text-[var(--rt-muted-fg)]">
                            Load {member?.load ?? 12}% of weekly capacity.
                          </p>
                        </HoverCardContent>
                      </HoverCard>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-[var(--rt-fg)]">
                          <span className="font-medium">{item.actor}</span> {item.action}{' '}
                          <span className="font-medium">{item.target}</span>
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--rt-muted-fg)]">{item.time}</p>
                      </div>
                      <Badge colorScheme={toneColor[item.tone]} variant="subtle">
                        {item.tone}
                      </Badge>
                    </li>
                  )
                })}
              </ol>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div className="space-y-1">
              <CardTitle>Onboarding tasks</CardTitle>
              <CardDescription>
                {done} of {tasks.length} complete
              </CardDescription>
            </div>
            <DropdownMenu
              trigger={
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" aria-label="Task options" icon={<MoreHorizontal className="h-4 w-4" />} />
                </DropdownMenuTrigger>
              }
              menuItems={[
                { label: 'Assign to team' },
                { label: 'Duplicate list' },
                { label: 'Export as CSV' },
                { type: 'separator' },
                { label: 'Archive all' },
              ]}
            />
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={(done / tasks.length) * 100} size="sm" />
            <ul className="space-y-3">
              {tasks.map((task) => (
                <li key={task.id} className="flex items-start gap-3">
                  <Checkbox
                    id={task.id}
                    checked={task.done}
                    onCheckedChange={(checked) =>
                      setTasks((prev) =>
                        prev.map((item) => (item.id === task.id ? { ...item, done: checked === true } : item)),
                      )
                    }
                  />
                  <label htmlFor={task.id} className="flex-1 cursor-pointer text-sm leading-5">
                    <span className={task.done ? 'text-[var(--rt-muted-fg)] line-through' : 'text-[var(--rt-fg)]'}>
                      {task.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-[var(--rt-muted-fg)]">Owner: {task.owner}</span>
                  </label>
                </li>
              ))}
            </ul>
            <Separator />
            <div className="flex flex-wrap gap-2">
              <Button
                colorScheme="success"
                size="sm"
                icon={<CheckCircle2 className="h-3.5 w-3.5" />}
                onClick={() => toast({ title: 'Marked complete', description: 'Nice work closing the list.', colorScheme: 'success' })}
              >
                Complete all
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast({ title: 'Digest sent', description: 'The team received the summary.', colorScheme: 'primary' })}
              >
                Send digest
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-5">
          <SectionHeading
            title="Connected reviewers"
            description="Hover a reviewer to preview their capacity and timezone."
          />
          <div className="flex flex-wrap items-center gap-3">
            {team.map((member) => (
              <Tooltip key={member.id}>
                <TooltipTrigger asChild>
                  <span className="relative inline-flex">
                    <Avatar
                      initials={member.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                      className="h-10 w-10"
                    />
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[var(--rt-bg)] ${
                        member.status === 'online'
                          ? 'bg-[var(--rt-success)]'
                          : member.status === 'away'
                            ? 'bg-[var(--rt-warning)]'
                            : 'bg-[var(--rt-muted-foreground)]'
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </TooltipTrigger>
                <TooltipContent
                  content={`${member.name} · ${member.role} · ${member.load}% load`}
                  placement="top"
                />
              </Tooltip>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  )
}
