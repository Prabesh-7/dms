import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { PrescriptionsView } from '@/components/prescriptions/prescriptions-view'

export const metadata: Metadata = { title: 'Prescriptions' }

export default function PrescriptionsPage() {
  return (
    <>
      <PageHeader title="Prescriptions" description="Issued prescriptions. Open one to print." />
      <PrescriptionsView />
    </>
  )
}
