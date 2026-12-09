import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/shared/page-header'
import { PrintButton } from '@/components/shared/print-button'
import { Letterhead } from '@/components/shared/letterhead'
import { dentistName, dentists, getPatient, prescriptions } from '@/lib/mock-data'
import { formatDate } from '@/lib/format'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  return { title: `Prescription ${id}` }
}

export default async function PrescriptionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const rx = prescriptions.find((r) => r.id === id)
  if (!rx) notFound()
  const patient = getPatient(rx.patientId)
  const dentist = dentists.find((d) => d.id === rx.dentistId)

  return (
    <>
      <PageHeader back={{ href: '/prescriptions', label: 'Prescriptions' }} title={rx.id} description={`${rx.patientName} · ${formatDate(rx.date)}`} actions={<PrintButton />} className="print:hidden" />
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 rounded-xl border border-border bg-card p-6 text-card-foreground sm:p-10 print:border-0 print:p-0">
        <Letterhead
          title="Prescription"
          meta={[
            { label: 'No.', value: rx.id },
            { label: 'Date', value: formatDate(rx.date) },
          ]}
        />
        <dl className="grid gap-4 text-sm sm:grid-cols-4">
          <div className="sm:col-span-2">
            <dt className="text-muted-foreground">Patient</dt>
            <dd className="font-medium">{rx.patientName}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Age / Gender</dt>
            <dd className="font-medium">{patient ? `${patient.age} · ${patient.gender}` : '—'}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Patient ID</dt>
            <dd className="font-medium">{rx.patientId}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-muted-foreground">Diagnosis</dt>
            <dd className="font-medium">{rx.diagnosis}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-muted-foreground">Allergies</dt>
            <dd className={patient?.allergies.length ? 'font-medium text-destructive' : 'font-medium'}>{patient?.allergies.join(', ') || 'None known'}</dd>
          </div>
        </dl>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-3xl font-semibold text-primary italic" aria-label="Prescription">
            Rx
          </h2>
          <ol className="flex flex-col divide-y divide-border rounded-lg border border-border">
            {rx.medications.map((m, i) => (
              <li key={m.name} className="flex flex-col gap-1 p-4 sm:flex-row sm:items-baseline sm:gap-4">
                <span className="text-sm text-muted-foreground tabular-nums">{i + 1}.</span>
                <div className="flex flex-1 flex-col gap-0.5">
                  <span className="font-medium">{m.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {m.dosage} · {m.frequency} · {m.duration}
                  </span>
                  {m.notes && <span className="text-sm">{m.notes}</span>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-1">
          <h2 className="text-sm font-medium">Advice</h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">{rx.advice}</p>
        </section>

        <footer className="mt-6 flex justify-end">
          <div className="flex w-56 flex-col items-center gap-1 border-t border-foreground pt-2 text-center text-sm">
            <span className="font-medium">{dentistName(rx.dentistId)}</span>
            <span className="text-muted-foreground">{dentist?.specialty}</span>
          </div>
        </footer>
      </article>
    </>
  )
}
