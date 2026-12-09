import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ClinicsView } from '@/components/admin/clinics-view'

export const metadata: Metadata = { title: 'Clinics' }

export default function AdminClinicsPage() {
  return (
    <>
      <PageHeader title="Clinics" description="Every tenant, its plan and subscription state." />
      <ClinicsView />
    </>
  )
}
