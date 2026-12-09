import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AlertTriangle, Phone } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/page-header'
import { StatusBadge } from '@/components/shared/status-badge'
import { PatientTabs } from '@/components/patients/patient-tabs'
import { BookForPatientButton } from '@/components/patients/book-for-patient-button'
import { getPatient } from '@/lib/mock-data'
import { formatCurrency, initials } from '@/lib/format'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  return { title: getPatient(id)?.name ?? 'Patient' }
}

export default async function PatientPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const patient = getPatient(id)
  if (!patient) notFound()

  return (
    <>
      <PageHeader
        back={{ href: '/patients', label: 'Patients' }}
        title={
          <span className="flex items-center gap-3">
            <Avatar size="lg">
              <AvatarFallback className="bg-accent font-medium text-accent-foreground">{initials(patient.name)}</AvatarFallback>
            </Avatar>
            <span className="flex flex-col">
              <span>{patient.name}</span>
              <span className="text-sm font-normal text-muted-foreground">
                {patient.id} · {patient.age} yrs · {patient.gender}
              </span>
            </span>
          </span>
        }
        actions={
          <>
            <Button variant="outline" render={<a href={`tel:${patient.phone}`} />} nativeButton={false}>
              <Phone data-icon="inline-start" />
              Call
            </Button>
            <BookForPatientButton patientId={patient.id} />
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge status={patient.status} />
        <span className="text-muted-foreground">
          Balance <span className={patient.balance > 0 ? 'font-medium text-destructive' : 'font-medium text-foreground'}>{formatCurrency(patient.balance)}</span>
        </span>
        {patient.allergies.length > 0 && (
          <span className="flex items-center gap-1.5 rounded-md bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
            <AlertTriangle className="size-3.5" aria-hidden />
            Allergic to {patient.allergies.join(', ')}
          </span>
        )}
      </div>

      <PatientTabs patient={patient} />
    </>
  )
}
