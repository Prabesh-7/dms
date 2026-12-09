import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { FollowUpsView } from '@/components/follow-ups/follow-ups-view'

export const metadata: Metadata = { title: 'Follow-ups' }

export default function FollowUpsPage() {
  return (
    <>
      <PageHeader title="Follow-ups" description="Recall patients after treatment and track outreach." />
      <FollowUpsView />
    </>
  )
}
