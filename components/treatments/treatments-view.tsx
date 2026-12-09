'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Progress } from '@/components/ui/progress'
import { DataTable, type Column } from '@/components/shared/data-table'
import { FilterSelect } from '@/components/shared/filter-select'
import { SearchInput } from '@/components/shared/search-input'
import { StatusBadge } from '@/components/shared/status-badge'
import { dentistName, dentists, treatments, type Treatment } from '@/lib/mock-data'
import { formatCurrency, formatDate } from '@/lib/format'

const columns: Column<Treatment>[] = [
  {
    key: 'procedure',
    header: 'Procedure',
    cell: (t) => (
      <div className="flex flex-col">
        <span className="font-medium">{t.procedure}</span>
        <Link href={`/patients/${t.patientId}`} className="text-xs text-muted-foreground hover:underline">
          {t.patientName}
        </Link>
      </div>
    ),
  },
  { key: 'tooth', header: 'Tooth', cell: (t) => t.tooth },
  { key: 'dentist', header: 'Dentist', cell: (t) => <span className="whitespace-nowrap">{dentistName(t.dentistId)}</span> },
  {
    key: 'progress',
    header: 'Progress',
    cell: (t) => (
      <div className="flex w-32 items-center gap-2">
        <Progress value={(t.sessionsDone / t.sessionsTotal) * 100} aria-label={`${t.sessionsDone} of ${t.sessionsTotal} sessions`} className="flex-1" />
        <span className="text-xs text-muted-foreground tabular-nums">
          {t.sessionsDone}/{t.sessionsTotal}
        </span>
      </div>
    ),
  },
  { key: 'next', header: 'Next session', cell: (t) => <span className="whitespace-nowrap">{t.nextSession ? formatDate(t.nextSession) : '—'}</span> },
  { key: 'cost', header: 'Cost', align: 'right', cell: (t) => <span className="tabular-nums">{formatCurrency(t.cost)}</span> },
  { key: 'status', header: 'Status', cell: (t) => <StatusBadge status={t.status} /> },
]

export function TreatmentsView() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [dentist, setDentist] = useState('all')
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return treatments.filter(
      (t) =>
        (!q || t.patientName.toLowerCase().includes(q) || t.procedure.toLowerCase().includes(q) || t.tooth.includes(q)) &&
        (status === 'all' || t.status === status) &&
        (dentist === 'all' || t.dentistId === dentist)
    )
  }, [query, status, dentist])

  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowId={(t) => t.id}
      toolbar={
        <>
          <SearchInput value={query} onChange={setQuery} label="Search treatments" placeholder="Search patient, procedure or tooth" className="w-full sm:w-72" />
          <FilterSelect
            label="Status"
            value={status}
            onChange={setStatus}
            options={[
              { label: 'All statuses', value: 'all' },
              { label: 'Planned', value: 'planned' },
              { label: 'In progress', value: 'in-progress' },
              { label: 'Completed', value: 'completed' },
              { label: 'Cancelled', value: 'cancelled' },
            ]}
          />
          <FilterSelect label="Dentist" value={dentist} onChange={setDentist} options={[{ label: 'All dentists', value: 'all' }, ...dentists.map((d) => ({ label: d.name, value: d.id }))]} />
        </>
      }
      empty={{ title: 'No treatments found', description: 'Adjust the search or filters.' }}
    />
  )
}
