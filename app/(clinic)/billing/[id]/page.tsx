import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/shared/page-header'
import { PrintButton } from '@/components/shared/print-button'
import { Letterhead } from '@/components/shared/letterhead'
import { StatusBadge } from '@/components/shared/status-badge'
import { RecordPaymentButton } from '@/components/billing/record-payment-button'
import { dentistName, invoices, invoiceTotals } from '@/lib/mock-data'
import { formatCurrency, formatDate } from '@/lib/format'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  return { title: `Invoice ${id}` }
}

export default async function InvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const inv = invoices.find((i) => i.id === id)
  if (!inv) notFound()
  const t = invoiceTotals(inv)

  return (
    <>
      <PageHeader
        back={{ href: '/billing', label: 'Billing' }}
        title={inv.id}
        description={`${inv.patientName} · Issued ${formatDate(inv.date)}`}
        actions={
          <>
            <PrintButton />
            {t.due > 0 && <RecordPaymentButton balance={t.due} />}
          </>
        }
        className="print:hidden"
      />
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 rounded-xl border border-border bg-card p-6 text-card-foreground sm:p-10 print:border-0 print:p-0">
        <Letterhead
          title="Invoice"
          meta={[
            { label: 'No.', value: inv.id },
            { label: 'Issued', value: formatDate(inv.date) },
            { label: 'Due', value: formatDate(inv.dueDate) },
          ]}
        />
        <div className="flex flex-wrap items-start justify-between gap-4 text-sm">
          <div className="flex flex-col">
            <span className="text-muted-foreground">Bill to</span>
            <span className="font-medium">{inv.patientName}</span>
            <span className="text-muted-foreground">Patient ID {inv.patientId}</span>
          </div>
          <div className="flex flex-col items-end gap-1">
            <StatusBadge status={inv.status} />
            <span className="text-muted-foreground">Treating dentist: {dentistName(inv.dentistId)}</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="py-2 font-medium">Description</th>
                <th className="py-2 font-medium">Tooth</th>
                <th className="py-2 text-right font-medium">Qty</th>
                <th className="py-2 text-right font-medium">Unit</th>
                <th className="py-2 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody>
              {inv.items.map((it, i) => (
                <tr key={i} className="border-b border-border">
                  <td className="py-3 font-medium">{it.description}</td>
                  <td className="py-3">{it.tooth ?? '—'}</td>
                  <td className="py-3 text-right tabular-nums">{it.qty}</td>
                  <td className="py-3 text-right tabular-nums">{formatCurrency(it.unitPrice)}</td>
                  <td className="py-3 text-right tabular-nums">{formatCurrency(it.qty * it.unitPrice)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <dl className="ml-auto grid w-full max-w-64 grid-cols-2 gap-y-1.5 text-sm">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="text-right tabular-nums">{formatCurrency(t.subtotal)}</dd>
          <dt className="text-muted-foreground">Discount</dt>
          <dd className="text-right tabular-nums">−{formatCurrency(inv.discount)}</dd>
          <dt className="border-t border-border pt-1.5 font-medium">Total</dt>
          <dd className="border-t border-border pt-1.5 text-right font-medium tabular-nums">{formatCurrency(t.total)}</dd>
          <dt className="text-muted-foreground">Paid</dt>
          <dd className="text-right tabular-nums">{formatCurrency(t.paid)}</dd>
          <dt className="font-semibold">Balance due</dt>
          <dd className="text-right font-semibold tabular-nums">{formatCurrency(t.due)}</dd>
        </dl>

        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-medium">Payments</h2>
          {inv.payments.length ? (
            <ul className="flex flex-col divide-y divide-border rounded-lg border border-border text-sm">
              {inv.payments.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-4 px-4 py-2.5">
                  <span className="flex flex-col">
                    <span className="font-medium">{p.method}</span>
                    <span className="text-xs text-muted-foreground">
                      {p.id} · {formatDate(p.date)}
                    </span>
                  </span>
                  <span className="tabular-nums">{formatCurrency(p.amount)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No payments recorded yet.</p>
          )}
        </section>
      </article>
    </>
  )
}
