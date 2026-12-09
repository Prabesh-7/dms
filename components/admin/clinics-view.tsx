'use client'

import { useMemo, useState } from 'react'
import { DataTable, type Column } from '@/components/shared/data-table'
import { FilterSelect } from '@/components/shared/filter-select'
import { SearchInput } from '@/components/shared/search-input'
import { StatusBadge } from '@/components/shared/status-badge'
import { platformClinics, type PlatformClinic } from '@/lib/mock-data'
import { formatCurrency, formatDate, formatNumber } from '@/lib/format'

const columns: Column<PlatformClinic>[] = [
  {
    key: 'name',
    header: 'Clinic',
    cell: (c) => (
      <div className="flex flex-col">
        <span className="font-medium">{c.name}</span>
        <span className="text-xs text-muted-foreground">
          {c.owner} · {c.city}
        </span>
      </div>
    ),
  },
  { key: 'plan', header: 'Plan', cell: (c) => c.plan },
  { key: 'patients', header: 'Patients', align: 'right', cell: (c) => <span className="tabular-nums">{formatNumber(c.usage.patients)}</span> },
  { key: 'staff', header: 'Staff', align: 'right', cell: (c) => <span className="tabular-nums">{c.usage.staff}</span> },
  { key: 'mrr', header: 'MRR', align: 'right', cell: (c) => <span className="tabular-nums">{formatCurrency(c.mrr)}</span> },
  { key: 'expiry', header: 'Renews / expires', cell: (c) => <span className="whitespace-nowrap">{formatDate(c.expiry)}</span> },
  { key: 'status', header: 'Status', cell: (c) => <StatusBadge status={c.status} /> },
]

export function ClinicsView() {
  const [query, setQuery] = useState('')
  const [plan, setPlan] = useState('all')
  const [status, setStatus] = useState('all')
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return platformClinics.filter(
      (c) => (plan === 'all' || c.plan === plan) && (status === 'all' || c.status === status) && (!q || c.name.toLowerCase().includes(q) || c.owner.toLowerCase().includes(q) || c.email.includes(q))
    )
  }, [query, plan, status])
  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowId={(c) => c.id}
      getRowHref={(c) => `/admin/clinics/${c.id}`}
      toolbar={
        <>
          <SearchInput value={query} onChange={setQuery} label="Search clinics" placeholder="Search clinic, owner or email" className="w-full sm:w-72" />
          <FilterSelect label="Plan" value={plan} onChange={setPlan} options={[{ label: 'All plans', value: 'all' }, ...['Starter', 'Growth', 'Enterprise'].map((p) => ({ label: p, value: p }))]} />
          <FilterSelect
            label="Status"
            value={status}
            onChange={setStatus}
            options={[{ label: 'All statuses', value: 'all' }, ...['active', 'trial', 'suspended', 'expired'].map((s) => ({ label: s[0].toUpperCase() + s.slice(1), value: s }))]}
          />
        </>
      }
      empty={{ title: 'No clinics found' }}
    />
  )
}
