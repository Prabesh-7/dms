'use client'

import { useMemo, useState } from 'react'
import { UserPlus } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { DataTable, type Column } from '@/components/shared/data-table'
import { FilterSelect } from '@/components/shared/filter-select'
import { SearchInput } from '@/components/shared/search-input'
import { StatusBadge } from '@/components/shared/status-badge'
import { NewPatientSheet } from '@/components/dialogs/new-patient-sheet'
import { dentistName, dentists, patients, type Patient } from '@/lib/mock-data'
import { formatCurrency, formatDate, initials } from '@/lib/format'

const columns: Column<Patient>[] = [
  {
    key: 'name',
    header: 'Patient',
    cell: (p) => (
      <div className="flex items-center gap-3">
        <Avatar size="sm">
          <AvatarFallback className="bg-accent text-xs text-accent-foreground">{initials(p.name)}</AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-medium">{p.name}</span>
          <span className="text-xs text-muted-foreground">{p.id}</span>
        </div>
      </div>
    ),
  },
  { key: 'age', header: 'Age / Gender', cell: (p) => `${p.age} · ${p.gender[0]}`, className: 'whitespace-nowrap' },
  { key: 'phone', header: 'Phone', cell: (p) => <span className="whitespace-nowrap tabular-nums">{p.phone}</span> },
  { key: 'dentist', header: 'Dentist', cell: (p) => <span className="whitespace-nowrap">{dentistName(p.dentistId)}</span> },
  { key: 'last', header: 'Last visit', cell: (p) => <span className="whitespace-nowrap">{formatDate(p.lastVisit)}</span> },
  {
    key: 'balance',
    header: 'Balance',
    align: 'right',
    cell: (p) => <span className={p.balance > 0 ? 'font-medium text-destructive tabular-nums' : 'text-muted-foreground tabular-nums'}>{formatCurrency(p.balance)}</span>,
  },
  { key: 'status', header: 'Status', cell: (p) => <StatusBadge status={p.status} /> },
]

export function PatientsTable() {
  const [query, setQuery] = useState('')
  const [dentist, setDentist] = useState('all')
  const [status, setStatus] = useState('all')
  const [open, setOpen] = useState(false)

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return patients.filter(
      (p) =>
        (!q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.phone.includes(q)) &&
        (dentist === 'all' || p.dentistId === dentist) &&
        (status === 'all' || p.status === status)
    )
  }, [query, dentist, status])

  return (
    <>
      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(p) => p.id}
        getRowHref={(p) => `/patients/${p.id}`}
        toolbar={
          <>
            <SearchInput value={query} onChange={setQuery} label="Search patients" placeholder="Search name, ID or phone" className="w-full sm:w-72" />
            <FilterSelect label="Dentist" value={dentist} onChange={setDentist} options={[{ label: 'All dentists', value: 'all' }, ...dentists.map((d) => ({ label: d.name, value: d.id }))]} />
            <FilterSelect
              label="Status"
              value={status}
              onChange={setStatus}
              options={[
                { label: 'All statuses', value: 'all' },
                { label: 'Active', value: 'active' },
                { label: 'Inactive', value: 'inactive' },
              ]}
            />
          </>
        }
        empty={{
          title: 'No patients match',
          description: 'Try a different name, ID or phone number, or clear the filters.',
          action: (
            <Button size="sm" onClick={() => setOpen(true)}>
              <UserPlus data-icon="inline-start" />
              New patient
            </Button>
          ),
        }}
      />
      <NewPatientSheet open={open} onOpenChange={setOpen} />
    </>
  )
}

export function NewPatientButton() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <UserPlus data-icon="inline-start" />
        New patient
      </Button>
      <NewPatientSheet open={open} onOpenChange={setOpen} />
    </>
  )
}
