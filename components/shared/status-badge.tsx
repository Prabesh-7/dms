import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export type Tone = 'success' | 'warning' | 'destructive' | 'primary' | 'info' | 'muted'

const toneByStatus: Record<string, Tone> = {
  paid: 'success',
  active: 'success',
  signed: 'success',
  'in stock': 'success',
  pending: 'warning',
  trial: 'warning',
  invited: 'warning',
  planned: 'warning',
  'low stock': 'warning',
  overdue: 'destructive',
  suspended: 'destructive',
  expired: 'destructive',
  'no-show': 'destructive',
  'out of stock': 'destructive',
  completed: 'primary',
  cancelled: 'muted',
  inactive: 'muted',
  deactivated: 'muted',
  draft: 'muted',
  scheduled: 'info',
  confirmed: 'info',
  'checked-in': 'primary',
  'in-progress': 'info',
}

export const toneClasses: Record<Tone, string> = {
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  destructive: 'bg-destructive/10 text-destructive',
  primary: 'bg-primary/10 text-primary',
  info: 'bg-info/10 text-info',
  muted: 'bg-muted text-muted-foreground',
}

export const toneDot: Record<Tone, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
  primary: 'bg-primary',
  info: 'bg-info',
  muted: 'bg-muted-foreground',
}

export function statusTone(status: string): Tone {
  return toneByStatus[status.toLowerCase()] ?? 'muted'
}

const toneBlock: Record<Tone, string> = {
  success: 'border-success bg-success/10 text-success',
  warning: 'border-warning bg-warning/10 text-warning',
  destructive: 'border-destructive bg-destructive/10 text-destructive',
  primary: 'border-primary bg-primary/10 text-primary',
  info: 'border-info bg-info/10 text-info',
  muted: 'border-muted-foreground bg-muted text-muted-foreground line-through',
}

export function toneByStatusClass(status: string) {
  return toneBlock[statusTone(status)]
}

function label(status: string) {
  const s = status.replace(/-/g, ' ')
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const tone = statusTone(status)
  return (
    <Badge variant="secondary" className={cn('gap-1.5 font-medium', toneClasses[tone], className)}>
      <span aria-hidden className={cn('size-1.5 rounded-full', toneDot[tone])} />
      {label(status)}
    </Badge>
  )
}
