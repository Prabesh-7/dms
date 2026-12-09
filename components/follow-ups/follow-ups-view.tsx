'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Check, Mail, MessageSquare, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DataTable, type Column } from '@/components/shared/data-table'
import { SearchInput } from '@/components/shared/search-input'
import { StatusBadge } from '@/components/shared/status-badge'
import { dentistName, followUps as seed, type FollowUp } from '@/lib/mock-data'
import { formatDate } from '@/lib/format'

const channelIcon = { Call: Phone, SMS: MessageSquare, Email: Mail }

export function FollowUpsView() {
  const [items, setItems] = useState(seed)
  const [tab, setTab] = useState('open')
  const [query, setQuery] = useState('')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items
      .filter((f) => (tab === 'open' ? f.status !== 'completed' : tab === 'all' ? true : f.status === tab))
      .filter((f) => !q || f.patientName.toLowerCase().includes(q) || f.reason.toLowerCase().includes(q))
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
  }, [items, tab, query])

  const count = (s: string) => items.filter((f) => (s === 'open' ? f.status !== 'completed' : f.status === s)).length

  const columns: Column<FollowUp>[] = [
    {
      key: 'patient',
      header: 'Patient',
      cell: (f) => (
        <Link href={`/patients/${f.patientId}`} className="font-medium hover:underline">
          {f.patientName}
        </Link>
      ),
    },
    { key: 'reason', header: 'Reason', cell: (f) => f.reason },
    { key: 'due', header: 'Due', cell: (f) => <span className="whitespace-nowrap">{formatDate(f.dueDate)}</span> },
    { key: 'dentist', header: 'Dentist', cell: (f) => <span className="whitespace-nowrap">{dentistName(f.dentistId)}</span> },
    {
      key: 'channel',
      header: 'Channel',
      cell: (f) => {
        const Icon = channelIcon[f.channel]
        return (
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Icon className="size-3.5" aria-hidden />
            {f.channel}
          </span>
        )
      },
    },
    { key: 'status', header: 'Status', cell: (f) => <StatusBadge status={f.status} /> },
    {
      key: 'action',
      header: <span className="sr-only">Actions</span>,
      align: 'right',
      cell: (f) =>
        f.status !== 'completed' ? (
          <Button size="sm" variant="outline" onClick={() => setItems((prev) => prev.map((x) => (x.id === f.id ? { ...x, status: 'completed' } : x)))}>
            <Check data-icon="inline-start" />
            Mark done
          </Button>
        ) : null,
    },
  ]

  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowId={(f) => f.id}
      toolbar={
        <>
          <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
            <TabsList>
              <TabsTrigger value="open">Open ({count('open')})</TabsTrigger>
              <TabsTrigger value="overdue">Overdue ({count('overdue')})</TabsTrigger>
              <TabsTrigger value="completed">Completed ({count('completed')})</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>
          </Tabs>
          <SearchInput value={query} onChange={setQuery} label="Search follow-ups" placeholder="Search patient or reason" className="w-full sm:w-64" />
        </>
      }
      empty={{ title: 'All caught up', description: 'No follow-ups in this view.' }}
    />
  )
}
