'use client'

import { useMemo, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DataTable, type Column } from '@/components/shared/data-table'
import { SearchInput } from '@/components/shared/search-input'
import { StatusBadge } from '@/components/shared/status-badge'
import { inventory as seed, stockStatus, type InventoryItem } from '@/lib/mock-data'
import { formatCurrency, formatDate } from '@/lib/format'

export function InventoryView() {
  const [items, setItems] = useState(seed)
  const [tab, setTab] = useState('all')
  const [query, setQuery] = useState('')

  const adjust = (id: string, delta: number) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, stock: Math.max(0, i.stock + delta) } : i)))

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((i) => (tab === 'all' || stockStatus(i) !== 'in stock') && (!q || i.name.toLowerCase().includes(q) || i.sku.toLowerCase().includes(q)))
  }, [items, tab, query])
  const alerts = items.filter((i) => stockStatus(i) !== 'in stock').length

  const columns: Column<InventoryItem>[] = [
    {
      key: 'name',
      header: 'Item',
      cell: (i) => (
        <div className="flex flex-col">
          <span className="font-medium">{i.name}</span>
          <span className="font-mono text-xs text-muted-foreground">{i.sku}</span>
        </div>
      ),
    },
    { key: 'category', header: 'Category', cell: (i) => i.category },
    {
      key: 'stock',
      header: 'Stock',
      cell: (i) => (
        <div className="flex items-center gap-1">
          <Button size="icon-sm" variant="ghost" aria-label={`Decrease ${i.name}`} onClick={() => adjust(i.id, -1)} disabled={i.stock === 0}>
            <Minus />
          </Button>
          <span className="w-8 text-center font-medium tabular-nums">{i.stock}</span>
          <Button size="icon-sm" variant="ghost" aria-label={`Increase ${i.name}`} onClick={() => adjust(i.id, 1)}>
            <Plus />
          </Button>
          <span className="text-xs text-muted-foreground">{i.unit}</span>
        </div>
      ),
    },
    { key: 'reorder', header: 'Reorder at', align: 'right', cell: (i) => <span className="tabular-nums">{i.reorderLevel}</span> },
    { key: 'supplier', header: 'Supplier', cell: (i) => <span className="whitespace-nowrap">{i.supplier}</span> },
    { key: 'cost', header: 'Unit cost', align: 'right', cell: (i) => <span className="tabular-nums">{formatCurrency(i.unitCost)}</span> },
    { key: 'expiry', header: 'Expiry', cell: (i) => <span className="whitespace-nowrap">{i.expiry ? formatDate(i.expiry) : '—'}</span> },
    { key: 'status', header: 'Status', cell: (i) => <StatusBadge status={stockStatus(i)} /> },
  ]

  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowId={(i) => i.id}
      toolbar={
        <>
          <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
            <TabsList>
              <TabsTrigger value="all">All items ({items.length})</TabsTrigger>
              <TabsTrigger value="alerts">Needs reorder ({alerts})</TabsTrigger>
            </TabsList>
          </Tabs>
          <SearchInput value={query} onChange={setQuery} label="Search inventory" placeholder="Search item or SKU" className="w-full sm:w-64" />
        </>
      }
      empty={{ title: 'Nothing to reorder', description: 'All items are above their reorder level.' }}
    />
  )
}
