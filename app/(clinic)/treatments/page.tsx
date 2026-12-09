import type { Metadata } from 'next'
import { Activity, CheckCircle2, ClipboardList, DollarSign } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { StatCard } from '@/components/shared/stat-card'
import { TreatmentsView } from '@/components/treatments/treatments-view'
import { treatments } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/format'

export const metadata: Metadata = { title: 'Treatments' }

export default function TreatmentsPage() {
  const by = (s: string) => treatments.filter((t) => t.status === s)
  const pipeline = [...by('planned'), ...by('in-progress')].reduce((s, t) => s + t.cost, 0)
  return (
    <>
      <PageHeader title="Treatments" description="Treatment plans and multi-session procedures." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="In progress" value={String(by('in-progress').length)} icon={Activity} />
        <StatCard label="Planned" value={String(by('planned').length)} icon={ClipboardList} />
        <StatCard label="Completed" value={String(by('completed').length)} icon={CheckCircle2} />
        <StatCard label="Open pipeline value" value={formatCurrency(pipeline)} icon={DollarSign} hint="planned + in progress" />
      </div>
      <TreatmentsView />
    </>
  )
}
