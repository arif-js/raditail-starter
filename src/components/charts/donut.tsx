export type DonutTone = 'brand' | 'success' | 'warning' | 'destructive' | 'secondary'

export type DonutSegment = { label: string; value: number; tone: DonutTone }

const toneColor: Record<DonutTone, string> = {
  brand: 'rgb(var(--brand-600))',
  success: 'rgb(var(--rt-success))',
  warning: 'rgb(var(--rt-warning))',
  destructive: 'rgb(var(--rt-destructive))',
  secondary: 'rgb(var(--rt-muted-foreground))',
}

const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/** Single-ring donut with a legend; used for plan mix on the dashboard. */
export function Donut({ segments, centerLabel }: { segments: DonutSegment[]; centerLabel: string }) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0) || 1

  // Cumulative offsets are computed per segment so nothing is mutated mid-render.
  const arcs = segments.map((segment, index) => {
    const length = (segment.value / total) * CIRCUMFERENCE
    const offset = segments
      .slice(0, index)
      .reduce((sum, previous) => sum + (previous.value / total) * CIRCUMFERENCE, 0)
    return { ...segment, length, offset }
  })

  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="relative h-40 w-40 shrink-0">
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
          <circle
            cx="70"
            cy="70"
            r={RADIUS}
            fill="none"
            stroke="rgb(var(--rt-muted))"
            strokeWidth="16"
          />
          {arcs.map((arc) => (
            <circle
              key={arc.label}
              cx="70"
              cy="70"
              r={RADIUS}
              fill="none"
              stroke={toneColor[arc.tone]}
              strokeWidth="16"
              strokeDasharray={`${arc.length} ${CIRCUMFERENCE - arc.length}`}
              strokeDashoffset={-arc.offset}
              strokeLinecap="butt"
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs text-[var(--rt-muted-fg)]">Total</span>
          <span className="text-lg font-semibold text-[var(--rt-fg)]">{centerLabel}</span>
        </div>
      </div>

      <ul className="space-y-2 text-sm">
        {segments.map((segment) => (
          <li key={segment.label} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: toneColor[segment.tone] }}
              aria-hidden="true"
            />
            <span className="text-[var(--rt-fg)]">{segment.label}</span>
            <span className="ml-auto tabular-nums text-[var(--rt-muted-fg)]">
              {Math.round((segment.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
