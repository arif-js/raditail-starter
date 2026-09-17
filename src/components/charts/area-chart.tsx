import { useId } from 'react'
import type { RevenuePoint } from '../../lib/data'

const WIDTH = 640
const HEIGHT = 240
const PAD_X = 8
const PAD_TOP = 16
const PAD_BOTTOM = 28

function buildPath(values: number[], max: number) {
  const innerW = WIDTH - PAD_X * 2
  const innerH = HEIGHT - PAD_TOP - PAD_BOTTOM

  return values.map((value, index) => {
    const x = PAD_X + (index / Math.max(values.length - 1, 1)) * innerW
    const y = PAD_TOP + innerH - (value / max) * innerH
    return { x, y }
  })
}

function toLine(points: { x: number; y: number }[]) {
  return points.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ')
}

/**
 * Dependency-free revenue chart. The brand gradient is driven by the same
 * CSS variables as the rest of the theme, so it recolors with the palette.
 */
export function AreaChart({ data }: { data: RevenuePoint[] }) {
  const gradientId = useId()
  const revenue = data.map((point) => point.revenue)
  const target = data.map((point) => point.target)
  const max = Math.max(...revenue, ...target) * 1.15

  const revenuePoints = buildPath(revenue, max)
  const targetPoints = buildPath(target, max)
  const first = revenuePoints[0]
  const last = revenuePoints[revenuePoints.length - 1]
  const baseline = HEIGHT - PAD_BOTTOM

  const areaPath = first && last
    ? `M ${first.x},${baseline} L ${toLine(revenuePoints).replace(/ /g, ' L ')} L ${last.x},${baseline} Z`
    : ''

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="h-56 w-full"
      role="img"
      aria-label="Monthly revenue against target"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgb(var(--brand-500))" stopOpacity="0.38" />
          <stop offset="100%" stopColor="rgb(var(--brand-500))" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {[0.25, 0.5, 0.75, 1].map((ratio) => {
        const y = PAD_TOP + (HEIGHT - PAD_TOP - PAD_BOTTOM) * (1 - ratio)
        return (
          <line
            key={ratio}
            x1={PAD_X}
            x2={WIDTH - PAD_X}
            y1={y}
            y2={y}
            stroke="rgb(var(--rt-border))"
            strokeWidth="1"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />
        )
      })}

      <path d={areaPath} fill={`url(#${gradientId})`} />
      <polyline
        points={toLine(revenuePoints)}
        fill="none"
        stroke="rgb(var(--brand-600))"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <polyline
        points={toLine(targetPoints)}
        fill="none"
        stroke="rgb(var(--rt-muted-foreground))"
        strokeWidth="1.5"
        strokeDasharray="6 6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      {revenuePoints.map((point, index) => (
        <circle
          key={data[index]?.month ?? index}
          cx={point.x}
          cy={point.y}
          r="3.5"
          fill="rgb(var(--rt-background))"
          stroke="rgb(var(--brand-600))"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      ))}

      {data.map((point, index) => {
        const p = revenuePoints[index]
        if (!p) return null
        return (
          <text
            key={point.month}
            x={p.x}
            y={HEIGHT - 8}
            textAnchor="middle"
            className="fill-[var(--rt-muted-fg)] text-[11px]"
          >
            {point.month}
          </text>
        )
      })}
    </svg>
  )
}
