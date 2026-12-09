import type { Metadata } from 'next'
import { AlertCircle, CheckCircle2, Clock, Receipt } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { StatCard } from '@/components/shared/stat-card'
import { BillingView, NewInvoiceButton } from '@/components/billing/billing-view'
import { invoices, invoiceTotals } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/format'

export const metadata: Metadata = { title: 'Billing' }

export default function BillingPage() {
  const t = invoices.map((i) => ({ ...invoiceTotals(i), status: i.status }))
  const sum = (f: (x: (typeof t)[number]) => number) => t.reduce((s, x) => s + f(x), 0)
  return (
    <>
      <PageHeader title="Billing" description="Invoices, payments and outstanding balances." actions={<NewInvoiceButton />} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Invoiced" value={formatCurrency(sum((x) => (x.status === 'cancelled' ? 0 : x.total)))} icon={Receipt} hint="last 60 days" />
        <StatCard label="Collected" value={formatCurrency(sum((x) => x.paid))} icon={CheckCircle2} />
        <StatCard label="Outstanding" value={formatCurrency(sum((x) => (x.status === 'pending' ? x.due : 0)))} icon={Clock} />
        <StatCard label="Overdue" value={formatCurrency(sum((x) => (x.status === 'overdue' ? x.due : 0)))} icon={AlertCircle} />
      </div>
      <BillingView />
    </>
  )
}
