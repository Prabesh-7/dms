'use client'

import { useMemo, useState } from 'react'
import { DataTable, type Column } from '@/components/shared/data-table'
import { SearchInput } from '@/components/shared/search-input'
import { dentistName, prescriptions, type Prescription } from '@/lib/mock-data'
import { formatDate } from '@/lib/format'

const columns: Column<Prescription>[] = [
  { key: 'id', header: 'Prescription', cell: (r) => <span className="font-medium text-primary">{r.id}</span> },
  { key: 'patient', header: 'Patient', cell: (r) => <span className="font-medium">{r.patientName}</span> },
  { key: 'diagnosis', header: 'Diagnosis', cell: (r) => r.diagnosis },
  { key: 'meds', header: 'Medications', cell: (r) => r.medications.map((m) => m.name.split(' ')[0]).join(', ') },
  { key: 'dentist', header: 'Dentist', cell: (r) => <span className="whitespace-nowrap">{dentistName(r.dentistId)}</span> },
  { key: 'date', header: 'Date', cell: (r) => <span className="whitespace-nowrap">{formatDate(r.date)}</span> },
]

export function PrescriptionsView() {
  const [query, setQuery] = useState('')
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return prescriptions.filter((r) => !q || r.patientName.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || r.diagnosis.toLowerCase().includes(q))
  }, [query])
  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowId={(r) => r.id}
      getRowHref={(r) => `/prescriptions/${r.id}`}
      toolbar={<SearchInput value={query} onChange={setQuery} label="Search prescriptions" placeholder="Search patient, ID or diagnosis" className="w-full sm:w-72" />}
      empty={{ title: 'No prescriptions found' }}
    />
  )
}
