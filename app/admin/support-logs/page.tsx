import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { supportLogs } from '@/lib/mock-data'

export const metadata: Metadata = { title: 'Support Logs' }

export default function SupportLogsPage() {
  return (
    <>
      <PageHeader title="Support access logs" description="Audit trail of platform staff entering tenant workspaces." />
      <SectionCard>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="px-5 py-3 font-medium">Session</th>
                <th className="px-5 py-3 font-medium">Admin</th>
                <th className="px-5 py-3 font-medium">Clinic</th>
                <th className="px-5 py-3 font-medium">Reason</th>
                <th className="px-5 py-3 font-medium">Started</th>
                <th className="px-5 py-3 text-right font-medium">Duration</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {supportLogs.map((l) => (
                <tr key={l.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3 font-mono text-xs">{l.id}</td>
                  <td className="px-5 py-3 whitespace-nowrap">{l.admin}</td>
                  <td className="px-5 py-3 font-medium whitespace-nowrap">{l.clinic}</td>
                  <td className="min-w-64 px-5 py-3 text-muted-foreground">{l.reason}</td>
                  <td className="px-5 py-3 whitespace-nowrap tabular-nums">{l.startedAt}</td>
                  <td className="px-5 py-3 text-right tabular-nums">{l.duration}</td>
                  <td className="px-5 py-3 text-right tabular-nums">{l.actions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </>
  )
}
