import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ConsentView } from '@/components/consent/consent-view'

export const metadata: Metadata = { title: 'Consent Forms' }

export default function ConsentFormsPage() {
  return (
    <>
      <PageHeader title="Consent forms" description="Procedure consent templates and signed records." />
      <ConsentView />
    </>
  )
}
