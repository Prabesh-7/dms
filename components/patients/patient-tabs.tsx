'use client'

import Link from 'next/link'
import { FileImage, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SectionCard } from '@/components/shared/section-card'
import { StatusBadge } from '@/components/shared/status-badge'
import { EmptyState } from '@/components/shared/empty-state'
import { DentalChart } from './dental-chart'
import { appointments, dentistName, invoiceTotals, invoices, patientFiles, prescriptions, treatments, type Patient } from '@/lib/mock-data'
import { formatCurrency, formatDate, formatTime } from '@/lib/format'

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  )
}

function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs text-muted-foreground">
            {head.map((h) => (
              <th key={h} scope="col" className="px-5 py-2.5 font-medium whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">{children}</tbody>
      </table>
    </div>
  )
}

const td = 'px-5 py-3 whitespace-nowrap'

export function PatientTabs({ patient }: { patient: Patient }) {
  const appts = appointments.filter((a) => a.patientId === patient.id).sort((a, b) => b.date.localeCompare(a.date))
  const tx = treatments.filter((t) => t.patientId === patient.id)
  const inv = invoices.filter((i) => i.patientId === patient.id)
  const rx = prescriptions.filter((r) => r.patientId === patient.id)

  return (
    <Tabs defaultValue="overview" className="flex flex-col gap-4">
      <div className="overflow-x-auto">
        <TabsList>
          {['Overview', 'Dental Chart', 'Appointments', 'Treatments', 'Billing', 'Prescriptions', 'X-rays & Files'].map((t) => (
            <TabsTrigger key={t} value={t.toLowerCase()}>
              {t}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <TabsContent value="overview" className="grid gap-6 lg:grid-cols-3">
        <SectionCard title="Contact" className="lg:col-span-2" bodyClassName="p-5">
          <dl className="grid gap-4 sm:grid-cols-2">
            <Detail label="Phone">{patient.phone}</Detail>
            <Detail label="Email">{patient.email}</Detail>
            <Detail label="Address">{patient.address}</Detail>
            <Detail label="Date of birth">{formatDate(patient.dob)}</Detail>
            <Detail label="Primary dentist">{dentistName(patient.dentistId)}</Detail>
            <Detail label="Registered">{formatDate(patient.registeredAt)}</Detail>
          </dl>
        </SectionCard>
        <SectionCard title="Medical" bodyClassName="p-5">
          <dl className="flex flex-col gap-4">
            <Detail label="Blood group">{patient.bloodGroup}</Detail>
            <Detail label="Allergies">
              {patient.allergies.length ? <span className="text-destructive">{patient.allergies.join(', ')}</span> : 'None known'}
            </Detail>
            <Detail label="Conditions">{patient.conditions.length ? patient.conditions.join(', ') : 'None'}</Detail>
            <Detail label="Medications">{patient.medications.length ? patient.medications.join(', ') : 'None'}</Detail>
          </dl>
        </SectionCard>
      </TabsContent>

      <TabsContent value="dental chart">
        <SectionCard title="Dental chart" description="FDI notation. Select a tooth to see findings." bodyClassName="p-5">
          <DentalChart />
        </SectionCard>
      </TabsContent>

      <TabsContent value="appointments">
        <SectionCard>
          {appts.length === 0 ? (
            <EmptyState title="No appointments" description="This patient has no booked appointments." />
          ) : (
            <Table head={['Date', 'Time', 'Procedure', 'Dentist', 'Room', 'Status']}>
              {appts.map((a) => (
                <tr key={a.id}>
                  <td className={td}>{formatDate(a.date)}</td>
                  <td className={`${td} tabular-nums`}>{formatTime(a.start)}</td>
                  <td className={td}>{a.procedure}</td>
                  <td className={td}>{dentistName(a.dentistId)}</td>
                  <td className={td}>{a.room}</td>
                  <td className={td}>
                    <StatusBadge status={a.status} />
                  </td>
                </tr>
              ))}
            </Table>
          )}
        </SectionCard>
      </TabsContent>

      <TabsContent value="treatments">
        <SectionCard>
          {tx.length === 0 ? (
            <EmptyState title="No treatments" description="No treatment plans recorded yet." />
          ) : (
            <Table head={['Procedure', 'Tooth', 'Sessions', 'Started', 'Cost', 'Status']}>
              {tx.map((t) => (
                <tr key={t.id}>
                  <td className={`${td} font-medium`}>{t.procedure}</td>
                  <td className={td}>{t.tooth}</td>
                  <td className={`${td} tabular-nums`}>
                    {t.sessionsDone} / {t.sessionsTotal}
                  </td>
                  <td className={td}>{formatDate(t.startDate)}</td>
                  <td className={`${td} tabular-nums`}>{formatCurrency(t.cost)}</td>
                  <td className={td}>
                    <StatusBadge status={t.status} />
                  </td>
                </tr>
              ))}
            </Table>
          )}
        </SectionCard>
      </TabsContent>

      <TabsContent value="billing">
        <SectionCard>
          {inv.length === 0 ? (
            <EmptyState title="No invoices" description="Nothing has been billed to this patient." />
          ) : (
            <Table head={['Invoice', 'Date', 'Total', 'Paid', 'Due', 'Status']}>
              {inv.map((i) => {
                const t = invoiceTotals(i)
                return (
                  <tr key={i.id}>
                    <td className={td}>
                      <Link href={`/billing/${i.id}`} className="font-medium text-primary hover:underline">
                        {i.id}
                      </Link>
                    </td>
                    <td className={td}>{formatDate(i.date)}</td>
                    <td className={`${td} tabular-nums`}>{formatCurrency(t.total)}</td>
                    <td className={`${td} tabular-nums`}>{formatCurrency(t.paid)}</td>
                    <td className={`${td} tabular-nums ${t.due > 0 ? 'text-destructive' : ''}`}>{formatCurrency(t.due)}</td>
                    <td className={td}>
                      <StatusBadge status={i.status} />
                    </td>
                  </tr>
                )
              })}
            </Table>
          )}
        </SectionCard>
      </TabsContent>

      <TabsContent value="prescriptions">
        <SectionCard>
          {rx.length === 0 ? (
            <EmptyState title="No prescriptions" description="No prescriptions issued for this patient." />
          ) : (
            <Table head={['Prescription', 'Date', 'Diagnosis', 'Medications', 'Dentist']}>
              {rx.map((r) => (
                <tr key={r.id}>
                  <td className={td}>
                    <Link href={`/prescriptions/${r.id}`} className="font-medium text-primary hover:underline">
                      {r.id}
                    </Link>
                  </td>
                  <td className={td}>{formatDate(r.date)}</td>
                  <td className={td}>{r.diagnosis}</td>
                  <td className={td}>{r.medications.length}</td>
                  <td className={td}>{dentistName(r.dentistId)}</td>
                </tr>
              ))}
            </Table>
          )}
        </SectionCard>
      </TabsContent>

      <TabsContent value="x-rays & files">
        <SectionCard
          title="X-rays & files"
          action={
            <Button size="sm" variant="outline">
              <Upload data-icon="inline-start" />
              Upload
            </Button>
          }
          bodyClassName="p-5"
        >
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {patientFiles.map((f) => (
              <li key={f.id} className="flex flex-col overflow-hidden rounded-lg border border-border">
                <div className="flex aspect-video items-center justify-center bg-muted text-muted-foreground">
                  <FileImage className="size-8" aria-hidden />
                </div>
                <div className="flex flex-col gap-0.5 p-3">
                  <span className="truncate text-sm font-medium">{f.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {f.type}
                    {f.tooth ? ` · Tooth ${f.tooth}` : ''} · {formatDate(f.date)} · {f.size}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>
      </TabsContent>
    </Tabs>
  )
}
