import type { Channel } from '../../lib/data'

/** Ranked bar list used for traffic channel breakdowns. */
export function BarList({ data }: { data: Channel[] }) {
  const max = Math.max(...data.map((entry) => entry.value))

  return (
    <ul className="space-y-3">
      {data.map((entry) => (
        <li key={entry.name} className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="font-medium text-[var(--rt-fg)]">{entry.name}</span>
            <span className="tabular-nums text-[var(--rt-muted-fg)]">
              {entry.value.toLocaleString()}
              <span className="ml-2 text-xs">{entry.share}%</span>
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--rt-muted-bg)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700 dark:from-brand-400 dark:to-brand-600"
              style={{ width: `${(entry.value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}
