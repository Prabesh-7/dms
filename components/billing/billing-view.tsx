'use client'

import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DataTable, type Column } from '@/components/shared/data-table'
import { SearchInput } from '@/components/shared/search-input'
import { StatusBadge } from '@/components/shared/status-badge'
import { NewInvoiceDialog } from '@/components/dialogs/new-invoice-dialog'
import { invoices, invoiceTotals, type Invoice } from '@/lib/mock-data'
import { formatCurrency, formatDate } from '@/lib/format'

const columns: Column<Invoice>[] = [
  { key: 'id', header: 'Invoice', cell: (i) => <span className="font-medium text-primary">{i.id}</span> },
  { key: 'patient', header: 'Patient', cell: (i) => <span className="font-medium">{i.patientName}</span> },
  { key: 'date', header: 'Issued', cell: (i) => <span className="whitespace-nowrap">{formatDate(i.date)}</span> },
  { key: 'due', header: 'Due date', cell: (i) => <span className="whitespace-nowrap">{formatDate(i.dueDate)}</span> },
  { key: 'total', header: 'Total', align: 'right', cell: (i) => <span className="tabular-nums">{formatCurrency(invoiceTotals(i).total)}</span> },
  {
    key: 'balance',
    header: 'Balance',
    align: 'right',
    cell: (i) => {
      const due = invoiceTotals(i).due
      return <span className={due > 0 ? 'font-medium tabular-nums' : 'text-muted-foreground tabular-nums'}>{formatCurrency(due)}</span>
    },
  },
  { key: 'status', header: 'Status', cell: (i) => <StatusBadge status={i.status} /> },
]

export function NewInvoiceButton() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus data-icon="inline-start" />
        New invoice
      </Button>
      <NewInvoiceDialog open={open} onOpenChange={setOpen} />
    </>
  )
}

export function BillingView() {
  const [tab, setTab] = useState('all')
  const [query, setQuery] = useState('')
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return invoices.filter((i) => (tab === 'all' || i.status === tab) && (!q || i.id.toLowerCase().includes(q) || i.patientName.toLowerCase().includes(q)))
  }, [tab, query])

  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowId={(i) => i.id}
      getRowHref={(i) => `/billing/${i.id}`}
      toolbar={
        <>
          <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="overdue">Overdue</TabsTrigger>
              <TabsTrigger value="paid">Paid</TabsTrigger>
            </TabsList>
          </Tabs>
          <SearchInput value={query} onChange={setQuery} label="Search invoices" placeholder="Search invoice or patient" className="w-full sm:w-64" />
        </>
      }
      empty={{ title: 'No invoices found', description: 'Adjust the search or status filter.' }}
    />
  )
}
