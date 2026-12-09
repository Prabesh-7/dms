import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { plans, platformClinics } from '@/lib/mock-data'
import { formatCurrency, formatNumber } from '@/lib/format'

export const metadata: Metadata = { title: 'Plans' }

export default function PlansPage() {
  return (
    <>
      <PageHeader title="Plans" description="Subscription tiers and the limits enforced per tenant." />
      <ul className="grid gap-4 lg:grid-cols-3">
        {plans.map((p) => {
          const tenants = platformClinics.filter((c) => c.plan === p.name)
          return (
            <li key={p.id} className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 text-card-foreground">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <h2 className="text-lg font-semibold">{p.name}</h2>
                  <p className="text-sm text-muted-foreground">{tenants.length} clinics</p>
                </div>
                <p className="text-right">
                  <span className="text-2xl font-semibold tabular-nums">{formatCurrency(p.price)}</span>
                  <span className="text-sm text-muted-foreground">/mo</span>
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-3 rounded-lg bg-muted p-4 text-sm">
                {[
                  ['Staff', formatNumber(p.limits.staff)],
                  ['Patients', formatNumber(p.limits.patients)],
                  ['Storage', `${formatNumber(p.limits.storageGb)} GB`],
                  ['Branches', String(p.limits.branches)],
                ].map(([label, value]) => (
                  <div key={label} className="flex flex-col">
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="font-medium tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="flex flex-col gap-2 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </>
  )
}
