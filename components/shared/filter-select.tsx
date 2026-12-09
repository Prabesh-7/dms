'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'

export type Option = { label: string; value: string }

export function FilterSelect({
  label,
  value,
  onChange,
  options,
  className,
  id,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: Option[]
  className?: string
  id?: string
}) {
  return (
    <Select items={options} value={value} onValueChange={(v) => onChange((v as string) ?? options[0].value)}>
      <SelectTrigger id={id} aria-label={label} className={cn('h-8 min-w-36', className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
