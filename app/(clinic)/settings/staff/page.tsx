import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { StaffView } from '@/components/settings/staff-view'

export const metadata: Metadata = { title: 'Staff & Roles' }

export default function StaffPage() {
  return (
    <>
      <PageHeader title="Staff & roles" description="Manage who can access the clinic workspace." />
      <StaffView />
    </>
  )
}
