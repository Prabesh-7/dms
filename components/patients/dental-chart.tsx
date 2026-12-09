'use client'

import { useState } from 'react'
import { dentalChart, type ToothCondition } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const conditionStyle: Record<ToothCondition, { label: string; className: string }> = {
  healthy: { label: 'Healthy', className: 'border-border bg-card text-foreground' },
  filling: { label: 'Filling', className: 'border-info/40 bg-info/10 text-info' },
  crown: { label: 'Crown', className: 'border-primary/40 bg-primary/10 text-primary' },
  'root-canal': { label: 'Root canal', className: 'border-warning/50 bg-warning/10 text-warning' },
  decay: { label: 'Decay', className: 'border-destructive/40 bg-destructive/10 text-destructive' },
  planned: { label: 'Planned', className: 'border-dashed border-primary/60 bg-card text-primary' },
  missing: { label: 'Missing', className: 'border-dashed border-border bg-muted text-muted-foreground line-through' },
}

const upper = ['18', '17', '16', '15', '14', '13', '12', '11', '21', '22', '23', '24', '25', '26', '27', '28']
const lower = ['48', '47', '46', '45', '44', '43', '42', '41', '31', '32', '33', '34', '35', '36', '37', '38']

export function DentalChart() {
  const [selected, setSelected] = useState('36')
  const info = dentalChart[selected] ?? { condition: 'healthy' as ToothCondition }

  const row = (teeth: string[], label: string) => (
    <div role="group" aria-label={label} className="grid grid-cols-16 gap-1">
      {teeth.map((t, i) => {
        const c = dentalChart[t]?.condition ?? 'healthy'
        return (
          <button
            key={t}
            type="button"
            onClick={() => setSelected(t)}
            aria-pressed={selected === t}
            aria-label={`Tooth ${t}, ${conditionStyle[c].label}`}
            className={cn(
              'flex aspect-[3/4] items-center justify-center rounded-md border text-xs font-medium tabular-nums transition-shadow',
              conditionStyle[c].className,
              i === 8 && 'ml-1 sm:ml-2',
              selected === t && 'ring-2 ring-ring ring-offset-2 ring-offset-card'
            )}
          >
            {t}
          </button>
        )
      })}
    </div>
  )

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2 overflow-x-auto pb-1">
        <div className="flex min-w-[36rem] flex-col gap-2">
          <p className="text-xs text-muted-foreground">Upper</p>
          {row(upper, 'Upper teeth')}
          {row(lower, 'Lower teeth')}
          <p className="text-xs text-muted-foreground">Lower</p>
        </div>
      </div>
      <div className="flex flex-col gap-1 rounded-lg bg-muted p-4" aria-live="polite">
        <p className="font-medium">
          Tooth {selected} · {conditionStyle[info.condition].label}
        </p>
        <p className="text-muted-foreground">{info.note ?? 'No findings recorded.'}</p>
      </div>
      <ul className="flex flex-wrap gap-3 text-xs text-muted-foreground" aria-label="Legend">
        {(Object.keys(conditionStyle) as ToothCondition[]).map((c) => (
          <li key={c} className="flex items-center gap-1.5">
            <span aria-hidden className={cn('size-3 rounded-sm border', conditionStyle[c].className)} />
            {conditionStyle[c].label}
          </li>
        ))}
      </ul>
    </div>
  )
}
