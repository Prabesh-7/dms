import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { AppointmentsView } from '@/components/appointments/appointments-view'

export const metadata: Metadata = { title: 'Appointments' }

export default function AppointmentsPage() {
  return (
    <>
      <PageHeader title="Appointments" description="Click an empty slot to book, or an appointment to open the patient." />
      <AppointmentsView />
    </>
  )
}
