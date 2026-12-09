import type { Metadata } from 'next'
import { SectionCard } from '@/components/shared/section-card'
import { PageHeader } from '@/components/shared/page-header'
import { ExpensesView } from '@/components/expenses/expenses-view'
import { BarCompareChart, ChartLegend } from '@/components/charts/bar-compare-chart'
import { expenses, monthlyFinance } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/format'

export const metadata: Metadata = { title: 'Expenses' }

const series = [
  { key: 'revenue', label: 'Revenue', color: 'var(--chart-1)' },
  { key: 'expenses', label: 'Expenses', color: 'var(--chart-3)' },
]

export default function ExpensesPage() {
  const byCategory = Object.entries(
    expenses.reduce<Record<string, number>>((acc, e) => ({ ...acc, [e.category]: (acc[e.category] ?? 0) + e.amount }), {})
  ).sort((a, b) => b[1] - a[1])
  const total = byCategory.reduce((s, [, v]) => s + v, 0)

  return (
    <>
      <PageHeader title="Expenses" description="Clinic spending against revenue." />
      <div className="grid gap-4 lg:grid-cols-3">
        <SectionCard title="Revenue vs expenses" description="Last 6 months" action={<ChartLegend series={series} />} className="lg:col-span-2" bodyClassName="p-5">
          <BarCompareChart data={monthlyFinance} xKey="month" series={series} label="Monthly revenue versus expenses for the last six months" />
        </SectionCard>
        <SectionCard title="By category" description={`${formatCurrency(total)} · last 30 days`} bodyClassName="p-5">
          <ul className="flex flex-col gap-3">
            {byCategory.map(([cat, amount]) => (
              <li key={cat} className="flex flex-col gap-1.5 text-sm">
                <div className="flex justify-between">
                  <span>{cat}</span>
                  <span className="tabular-nums text-muted-foreground">{formatCurrency(amount)}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${(amount / total) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>
      <ExpensesView />
    </>
  )
}
