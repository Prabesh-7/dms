import type { Metadata } from 'next'
import Link from 'next/link'
import { AlertTriangle, CalendarDays, DollarSign, Receipt, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BarCompareChart, ChartLegend } from '@/components/charts/bar-compare-chart'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { StatCard } from '@/components/shared/stat-card'
import { StatusBadge } from '@/components/shared/status-badge'
import { EmptyState } from '@/components/shared/empty-state'
import { TODAY, appointments, dentistName, followUps, inventory, invoiceTotals, invoices, monthlyFinance, patients, stockStatus } from '@/lib/mock-data'
import { addMinutes, formatCurrency, formatDate, formatShortDate, formatTime } from '@/lib/format'

export const metadata: Metadata = { title: 'Dashboard' }

const series = [
  { key: 'revenue', label: 'Revenue', color: 'var(--primary)' },
  { key: 'expenses', label: 'Expenses', color: 'var(--muted-foreground)' },
]

export default function DashboardPage() {
  const today = appointments.filter((a) => a.date === TODAY).sort((a, b) => a.start.localeCompare(b.start))
  const newPatients = patients.filter((p) => p.registeredAt.startsWith('2026-12')).length
  const outstanding = invoices.reduce((s, inv) => s + invoiceTotals(inv).due, 0)
  const overdueCount = invoices.filter((i) => i.status === 'overdue').length
  const dueFollowUps = followUps.filter((f) => f.status !== 'completed').sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 5)
  const lowStock = inventory.filter((i) => stockStatus(i) !== 'in stock')
  const revenue = monthlyFinance.at(-1)!.revenue

  return (
    <>
      <PageHeader
        title="Good morning, Dr. Chen"
        description={`${formatDate(TODAY)} · Downtown branch`}
        actions={
          <Button variant="outline" render={<Link href="/appointments" />} nativeButton={false}>
            <CalendarDays data-icon="inline-start" />
            Open calendar
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Today's appointments" value={String(today.length)} icon={CalendarDays} hint={`${today.filter((a) => a.status === 'completed').length} completed`} />
        <StatCard label="New patients" value={String(newPatients)} icon={UserPlus} change={12.5} hint="this month" />
        <StatCard label="Monthly revenue" value={formatCurrency(revenue)} icon={DollarSign} change={8.4} hint="vs. Nov 1–9" />
        <StatCard label="Outstanding dues" value={formatCurrency(outstanding)} icon={Receipt} hint={`${overdueCount} invoices overdue`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <SectionCard
          title="Today's schedule"
          description={`${today.length} appointments across 3 chairs`}
          className="lg:col-span-2"
          action={
            <Button variant="ghost" size="sm" render={<Link href="/appointments" />} nativeButton={false}>
              View all
            </Button>
          }
        >
          {today.length === 0 ? (
            <EmptyState icon={CalendarDays} title="No appointments today" description="Enjoy the quiet — or book a walk-in." />
          ) : (
            <ul className="divide-y divide-border">
              {today.map((a) => (
                <li key={a.id}>
                  <Link href={`/patients/${a.patientId}`} className="flex items-center gap-4 px-5 py-3 transition-colors hover:bg-muted/60">
                    <div className="flex w-16 shrink-0 flex-col text-xs tabular-nums">
                      <span className="font-medium text-foreground">{formatTime(a.start)}</span>
                      <span className="text-muted-foreground">{formatTime(addMinutes(a.start, a.duration))}</span>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate font-medium">{a.patientName}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {a.procedure} · {dentistName(a.dentistId)}
                      </span>
                    </div>
                    <StatusBadge status={a.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>

        <SectionCard title="Revenue vs expenses" description="Last 6 months" className="lg:col-span-3" action={<ChartLegend series={series} />} bodyClassName="p-5">
          <BarCompareChart data={monthlyFinance} xKey="month" series={series} label="Bar chart of monthly revenue and expenses from July to December" />
        </SectionCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard
          title="Follow-ups due"
          action={
            <Button variant="ghost" size="sm" render={<Link href="/follow-ups" />} nativeButton={false}>
              View all
            </Button>
          }
        >
          <ul className="divide-y divide-border">
            {dueFollowUps.map((f) => (
              <li key={f.id} className="flex items-center gap-4 px-5 py-3">
                <div className="flex min-w-0 flex-1 flex-col">
                  <Link href={`/patients/${f.patientId}`} className="truncate font-medium hover:underline">
                    {f.patientName}
                  </Link>
                  <span className="truncate text-xs text-muted-foreground">{f.reason}</span>
                </div>
                <span className="text-xs text-muted-foreground tabular-nums">{formatShortDate(f.dueDate)}</span>
                <StatusBadge status={f.status} />
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard
          title="Low-stock alerts"
          description={`${lowStock.length} items at or below reorder level`}
          action={
            <Button variant="ghost" size="sm" render={<Link href="/inventory" />} nativeButton={false}>
              Inventory
            </Button>
          }
        >
          <ul className="divide-y divide-border">
            {lowStock.map((i) => (
              <li key={i.id} className="flex items-center gap-4 px-5 py-3">
                <AlertTriangle className={i.stock === 0 ? 'size-4 shrink-0 text-destructive' : 'size-4 shrink-0 text-warning'} aria-hidden />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-medium">{i.name}</span>
                  <span className="truncate text-xs text-muted-foreground">{i.supplier}</span>
                </div>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {i.stock} / {i.reorderLevel}
                </span>
                <StatusBadge status={stockStatus(i)} />
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </>
  )
}
