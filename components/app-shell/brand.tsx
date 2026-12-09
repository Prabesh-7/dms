import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-semibold tracking-tight text-primary-foreground',
        className
      )}
    >
      Df
    </span>
  )
}

export function Brand({ subtitle, labelClassName }: { subtitle?: string; labelClassName?: string }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <BrandMark />
      <span className={cn('flex min-w-0 flex-col leading-tight', labelClassName)}>
        <span className="text-sm font-semibold text-foreground">DentaFlow</span>
        {subtitle && <span className="truncate text-xs text-muted-foreground">{subtitle}</span>}
      </span>
    </span>
  )
}
