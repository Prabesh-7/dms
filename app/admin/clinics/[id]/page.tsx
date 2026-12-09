import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Progress } from '@/components/ui/progress'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { TenantActions } from '@/components/admin/tenant-actions'
import { plans, platformClinics, supportLogs } from '@/lib/mock-data'
import { formatCurrency, formatDate, formatNumber } from '@/lib/format'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  return { title: platformClinics.find((c) => c.id === id)?.name ?? 'Clinic' }
}

export default async function AdminClinicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const clinic = platformClinics.find((c) => c.id === id)
  if (!clinic) notFound()
  const plan = plans.find((p) => p.name === clinic.plan)!
  const usage = [
    { label: 'Staff seats', used: clinic.usage.staff, limit: plan.limits.staff, unit: '' },
    { label: 'Patients', used: clinic.usage.patients, limit: plan.limits.patients, unit: '' },
    { label: 'File storage', used: clinic.usage.storageGb, limit: plan.limits.storageGb, unit: ' GB' },
    { label: 'Branches', used: clinic.usage.branches, limit: plan.limits.branches, unit: '' },
  ]
  const logs = supportLogs.filter((l) => l.clinic === clinic.name)

  return (
    <>
      <PageHeader back={{ href: '/admin/clinics', label: 'Clinics' }} title={clinic.name} description={`${clinic.owner} · ${clinic.email}`} actions={<TenantActions clinic={clinic} />} />
      <div className="grid gap-4 lg:grid-cols-3">
        <SectionCard title="Subscription" bodyClassName="p-5">
          <dl className="grid grid-cols-2 gap-y-3 text-sm">
            <dt className="text-muted-foreground">Plan</dt>
            <dd className="text-right font-medium">{clinic.plan}</dd>
            <dt className="text-muted-foreground">List price</dt>
            <dd className="text-right tabular-nums">{formatCurrency(plan.price)}/mo</dd>
            <dt className="text-muted-foreground">Current MRR</dt>
            <dd className="text-right tabular-nums">{formatCurrency(clinic.mrr)}</dd>
            <dt className="text-muted-foreground">Renews / expires</dt>
            <dd className="text-right">{formatDate(clinic.expiry)}</dd>
            <dt className="text-muted-foreground">Customer since</dt>
            <dd className="text-right">{formatDate(clinic.createdAt)}</dd>
            <dt className="text-muted-foreground">City</dt>
            <dd className="text-right">{clinic.city}</dd>
          </dl>
        </SectionCard>
        <SectionCard title="Usage against plan limits" className="lg:col-span-2" bodyClassName="grid gap-5 p-5 sm:grid-cols-2">
          {usage.map((u) => {
            const pct = Math.min((u.used / u.limit) * 100, 100)
            return (
              <div key={u.label} className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium">{u.label}</span>
                  <span className="text-muted-foreground tabular-nums">
                    {formatNumber(u.used)}
                    {u.unit} / {formatNumber(u.limit)}
                    {u.unit}
                  </span>
                </div>
                <Progress value={pct} aria-label={`${u.label} ${Math.round(pct)}% used`} />
              </div>
            )
          })}
        </SectionCard>
      </div>
      <SectionCard title="Support access history" description="Every platform-admin session in this tenant.">
        {logs.length ? (
          <ul className="divide-y divide-border">
            {logs.map((l) => (
              <li key={l.id} className="flex flex-col gap-1 px-5 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                <span className="flex flex-col">
                  <span className="font-medium">{l.reason}</span>
                  <span className="text-xs text-muted-foreground">
                    {l.id} · {l.admin} · {l.startedAt}
                  </span>
                </span>
                <span className="text-xs text-muted-foreground">
                  {l.duration} · {l.actions} actions
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-5 text-sm text-muted-foreground">No support sessions recorded.</p>
        )}
      </SectionCard>
    </>
  )
}
