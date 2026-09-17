import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from 'raditail'
import { Badge } from './badge'
import { Card } from './card'
import type { Metric } from '../../lib/data'

const sparkPoints: Record<string, number[]> = {
  mrr: [24, 30, 28, 38, 46, 44, 58, 66, 78],
  users: [18, 24, 26, 32, 30, 42, 48, 56, 64],
  churn: [58, 54, 50, 52, 44, 40, 34, 30, 24],
  latency: [72, 68, 66, 58, 60, 50, 46, 40, 34],
}

function Sparkline({ values, tone }: { values: number[]; tone: 'up' | 'down' }) {
  const width = 120
  const height = 40
  const max = Math.max(...values)
  const min = Math.min(...values)
  const span = max - min || 1

  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width
      const y = height - ((value - min) / span) * height
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn('h-10 w-28 shrink-0', tone === 'up' ? 'text-brand-500' : 'text-emerald-500')}
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

/**
 * A stat tile. `trend="down"` is treated as good for metrics like churn and
 * latency, so the delta badge stays green when the number falls.
 */
export function StatCard({ metric, footer }: { metric: Metric; footer?: ReactNode }) {
  const positive = metric.trend === 'down'
  const Icon = positive ? ArrowDownRight : ArrowUpRight

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <p className="text-sm font-medium text-[var(--rt-muted-fg)]">{metric.label}</p>
          <p className="text-3xl font-semibold tracking-tight text-[var(--rt-fg)]">{metric.value}</p>
          <div className="flex items-center gap-2">
            <Badge colorScheme={positive ? 'success' : 'warning'}>
              <Icon className="h-3 w-3" />
              {metric.delta}
            </Badge>
            <span className="text-xs text-[var(--rt-muted-fg)]">{metric.hint}</span>
          </div>
        </div>
        <Sparkline values={sparkPoints[metric.id] ?? [1, 2, 3]} tone={metric.trend} />
      </div>
      {footer ? <div className="mt-4">{footer}</div> : null}
    </Card>
  )
}
