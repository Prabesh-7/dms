'use client'

import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatCurrency } from '@/lib/format'

type Series = { key: string; label: string; color: string }

function ChartTooltip({ active, payload, label, series }: { active?: boolean; payload?: { dataKey: string; value: number }[]; label?: string; series: Series[] }) {
  if (!active || !payload?.length) return null
  return (
    <div className="flex flex-col gap-1 rounded-lg border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-sm">
      <p className="font-medium">{label}</p>
      {payload.map((p) => {
        const s = series.find((x) => x.key === p.dataKey)
        return (
          <p key={p.dataKey} className="flex items-center gap-2 tabular-nums">
            <span aria-hidden className="size-2 rounded-sm" style={{ background: s?.color }} />
            <span className="text-muted-foreground">{s?.label}</span>
            <span className="ml-auto font-medium">{formatCurrency(p.value)}</span>
          </p>
        )
      })}
    </div>
  )
}

export function ChartLegend({ series }: { series: Series[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
      {series.map((s) => (
        <li key={s.key} className="flex items-center gap-1.5">
          <span aria-hidden className="size-2 rounded-sm" style={{ background: s.color }} />
          {s.label}
        </li>
      ))}
    </ul>
  )
}

const axis = { stroke: 'var(--muted-foreground)', fontSize: 12, tickLine: false, axisLine: false }

export function BarCompareChart({
  data,
  xKey,
  series,
  height = 260,
  label,
}: {
  data: Record<string, string | number>[]
  xKey: string
  series: Series[]
  height?: number
  label: string
}) {
  return (
    <div role="img" aria-label={label} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={4} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey={xKey} {...axis} />
          <YAxis {...axis} width={48} tickFormatter={(v: number) => (v >= 1000 ? `${v / 1000}k` : String(v))} />
          <Tooltip cursor={{ fill: 'var(--muted)' }} content={<ChartTooltip series={series} />} />
          {series.map((s) => (
            <Bar key={s.key} dataKey={s.key} fill={s.color} radius={[4, 4, 0, 0]} maxBarSize={28} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function LineTrendChart({
  data,
  xKey,
  series,
  height = 240,
  label,
}: {
  data: Record<string, string | number>[]
  xKey: string
  series: Series[]
  height?: number
  label: string
}) {
  return (
    <div role="img" aria-label={label} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey={xKey} {...axis} />
          <YAxis {...axis} width={48} tickFormatter={(v: number) => (v >= 1000 ? `${v / 1000}k` : String(v))} />
          <Tooltip content={<ChartTooltip series={series} />} />
          {series.map((s) => (
            <Line key={s.key} type="monotone" dataKey={s.key} stroke={s.color} strokeWidth={2} dot={{ r: 3, fill: s.color }} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
