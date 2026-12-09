import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ClinicSettingsForm } from '@/components/settings/clinic-settings-form'

export const metadata: Metadata = { title: 'Clinic Settings' }

export default function ClinicSettingsPage() {
  return (
    <>
      <PageHeader title="Clinic settings" description="Profile, branches and patient communication." />
      <div className="w-full max-w-3xl">
        <ClinicSettingsForm />
      </div>
    </>
  )
}
