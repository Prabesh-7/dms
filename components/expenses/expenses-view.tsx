'use client'

import { useMemo, useState } from 'react'
import { DataTable, type Column } from '@/components/shared/data-table'
import { FilterSelect } from '@/components/shared/filter-select'
import { SearchInput } from '@/components/shared/search-input'
import { StatusBadge } from '@/components/shared/status-badge'
import { expenses, type Expense } from '@/lib/mock-data'
import { formatCurrency, formatDate } from '@/lib/format'

const categories = ['Supplies', 'Lab fees', 'Rent', 'Utilities', 'Salaries', 'Equipment', 'Marketing']

const columns: Column<Expense>[] = [
  { key: 'date', header: 'Date', cell: (e) => <span className="whitespace-nowrap">{formatDate(e.date)}</span> },
  {
    key: 'vendor',
    header: 'Vendor',
    cell: (e) => (
      <div className="flex flex-col">
        <span className="font-medium">{e.vendor}</span>
        <span className="text-xs text-muted-foreground">{e.description}</span>
      </div>
    ),
  },
  { key: 'category', header: 'Category', cell: (e) => e.category },
  { key: 'method', header: 'Method', cell: (e) => e.method },
  { key: 'amount', header: 'Amount', align: 'right', cell: (e) => <span className="font-medium tabular-nums">{formatCurrency(e.amount)}</span> },
  { key: 'status', header: 'Status', cell: (e) => <StatusBadge status={e.status} /> },
]

export function ExpensesView() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return expenses.filter((e) => (category === 'all' || e.category === category) && (!q || e.vendor.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)))
  }, [query, category])
  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowId={(e) => e.id}
      toolbar={
        <>
          <SearchInput value={query} onChange={setQuery} label="Search expenses" placeholder="Search vendor or description" className="w-full sm:w-72" />
          <FilterSelect label="Category" value={category} onChange={setCategory} options={[{ label: 'All categories', value: 'all' }, ...categories.map((c) => ({ label: c, value: c }))]} />
        </>
      }
      empty={{ title: 'No expenses found' }}
    />
  )
}
