import type { Metadata } from 'next'
import { DollarSign, Percent, TrendingUp, Users } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { StatCard } from '@/components/shared/stat-card'
import { BarCompareChart, ChartLegend, LineTrendChart } from '@/components/charts/bar-compare-chart'
import { dentistName, dentistPerformance, monthlyFinance } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/format'

export const metadata: Metadata = { title: 'Reports' }

const finance = [
  { key: 'revenue', label: 'Revenue', color: 'var(--chart-1)' },
  { key: 'expenses', label: 'Expenses', color: 'var(--chart-3)' },
]
const profit = [{ key: 'profit', label: 'Net profit', color: 'var(--chart-2)' }]

export default function ReportsPage() {
  const full = monthlyFinance.slice(0, 5)
  const revenue = full.reduce((s, m) => s + m.revenue, 0)
  const exp = full.reduce((s, m) => s + m.expenses, 0)
  const profitData = monthlyFinance.map((m) => ({ month: m.month, profit: m.revenue - m.expenses }))

  return (
    <>
      <PageHeader title="Reports" description="Jul – Dec 2026. December is month to date." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue (Jul–Nov)" value={formatCurrency(revenue)} icon={DollarSign} />
        <StatCard label="Net profit" value={formatCurrency(revenue - exp)} icon={TrendingUp} />
        <StatCard label="Profit margin" value={`${Math.round(((revenue - exp) / revenue) * 100)}%`} icon={Percent} />
        <StatCard label="New patients" value={String(dentistPerformance.reduce((s, d) => s + d.newPatients, 0))} icon={Users} hint="last 90 days" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard title="Revenue vs expenses" action={<ChartLegend series={finance} />} bodyClassName="p-5">
          <BarCompareChart data={monthlyFinance} xKey="month" series={finance} label="Monthly revenue versus expenses" />
        </SectionCard>
        <SectionCard title="Net profit trend" bodyClassName="p-5">
          <LineTrendChart data={profitData} xKey="month" series={profit} height={260} label="Monthly net profit trend" />
        </SectionCard>
      </div>
      <SectionCard title="Dentist performance" description="Last 90 days">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="px-5 py-3 font-medium">Dentist</th>
                <th className="px-5 py-3 text-right font-medium">Appointments</th>
                <th className="px-5 py-3 text-right font-medium">Completion</th>
                <th className="px-5 py-3 text-right font-medium">New patients</th>
                <th className="px-5 py-3 text-right font-medium">Rating</th>
                <th className="px-5 py-3 text-right font-medium">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {dentistPerformance.map((d) => (
                <tr key={d.dentistId} className="border-b border-border last:border-0">
                  <td className="px-5 py-3 font-medium whitespace-nowrap">{dentistName(d.dentistId)}</td>
                  <td className="px-5 py-3 text-right tabular-nums">{d.appointments}</td>
                  <td className="px-5 py-3 text-right tabular-nums">{Math.round((d.completed / d.appointments) * 100)}%</td>
                  <td className="px-5 py-3 text-right tabular-nums">{d.newPatients}</td>
                  <td className="px-5 py-3 text-right tabular-nums">{d.avgRating.toFixed(1)}</td>
                  <td className="px-5 py-3 text-right font-medium tabular-nums">{formatCurrency(d.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </>
  )
}
