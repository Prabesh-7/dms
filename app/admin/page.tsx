import type { Metadata } from 'next'
import Link from 'next/link'
import { AlertTriangle, Building2, DollarSign, FlaskConical } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { StatCard } from '@/components/shared/stat-card'
import { StatusBadge } from '@/components/shared/status-badge'
import { LineTrendChart } from '@/components/charts/bar-compare-chart'
import { mrrHistory, platformClinics, TODAY } from '@/lib/mock-data'
import { formatCurrency, formatDate } from '@/lib/format'

export const metadata: Metadata = { title: 'Platform Overview' }

const mrrSeries = [{ key: 'mrr', label: 'MRR', color: 'var(--chart-1)' }]

function daysUntil(iso: string) {
  return Math.round((new Date(iso).getTime() - new Date(TODAY).getTime()) / 86_400_000)
}

export default function AdminOverviewPage() {
  const active = platformClinics.filter((c) => c.status === 'active')
  const trials = platformClinics.filter((c) => c.status === 'trial')
  const mrr = platformClinics.reduce((s, c) => s + c.mrr, 0)
  const expiring = platformClinics
    .filter((c) => c.status !== 'expired' && c.status !== 'suspended' && daysUntil(c.expiry) >= 0 && daysUntil(c.expiry) <= 21)
    .sort((a, b) => a.expiry.localeCompare(b.expiry))

  return (
    <>
      <PageHeader title="Platform overview" description="All clinic tenants on DentaFlow." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Monthly recurring revenue" value={formatCurrency(mrr)} icon={DollarSign} change={-4.3} />
        <StatCard label="Active clinics" value={String(active.length)} icon={Building2} hint={`of ${platformClinics.length} total`} />
        <StatCard label="On trial" value={String(trials.length)} icon={FlaskConical} />
        <StatCard label="Expiring in 21 days" value={String(expiring.length)} icon={AlertTriangle} />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <SectionCard title="MRR" description="Last 6 months" className="lg:col-span-2" bodyClassName="p-5">
          <LineTrendChart data={mrrHistory} xKey="month" series={mrrSeries} height={260} label="Monthly recurring revenue over the last six months" />
        </SectionCard>
        <SectionCard title="Upcoming renewals">
          {expiring.length ? (
            <ul className="divide-y divide-border">
              {expiring.map((c) => (
                <li key={c.id}>
                  <Link href={`/admin/clinics/${c.id}`} className="flex items-center justify-between gap-3 px-5 py-3 text-sm hover:bg-muted">
                    <span className="flex flex-col">
                      <span className="font-medium">{c.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {c.plan} · {formatDate(c.expiry)}
                      </span>
                    </span>
                    <span className="text-xs font-medium text-warning tabular-nums">{daysUntil(c.expiry)}d</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-5 text-sm text-muted-foreground">No renewals due soon.</p>
          )}
        </SectionCard>
      </div>
      <SectionCard title="Tenants needing attention">
        <ul className="divide-y divide-border">
          {platformClinics
            .filter((c) => c.status === 'suspended' || c.status === 'expired')
            .map((c) => (
              <li key={c.id}>
                <Link href={`/admin/clinics/${c.id}`} className="flex items-center justify-between gap-3 px-5 py-3 text-sm hover:bg-muted">
                  <span className="flex flex-col">
                    <span className="font-medium">{c.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {c.owner} · {c.city}
                    </span>
                  </span>
                  <StatusBadge status={c.status} />
                </Link>
              </li>
            ))}
        </ul>
      </SectionCard>
    </>
  )
}
