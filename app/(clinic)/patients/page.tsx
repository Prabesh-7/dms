import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { NewPatientButton, PatientsTable } from '@/components/patients/patients-table'
import { patients } from '@/lib/mock-data'

export const metadata: Metadata = { title: 'Patients' }

export default function PatientsPage() {
  return (
    <>
      <PageHeader title="Patients" description={`${patients.length} registered patients`} actions={<NewPatientButton />} />
      <PatientsTable />
    </>
  )
}
