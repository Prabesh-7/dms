'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { EmptyState } from '@/components/shared/empty-state'
import { cn } from '@/lib/utils'

export type Column<T> = {
  key: string
  header: React.ReactNode
  cell: (row: T) => React.ReactNode
  className?: string
  align?: 'left' | 'right'
}

export function DataTable<T>({
  columns,
  rows,
  getRowId,
  getRowHref,
  onRowClick,
  pageSize = 10,
  toolbar,
  empty,
  className,
}: {
  columns: Column<T>[]
  rows: T[]
  getRowId: (row: T) => string
  getRowHref?: (row: T) => string
  onRowClick?: (row: T) => void
  pageSize?: number
  toolbar?: React.ReactNode
  empty?: { title: string; description?: string; action?: React.ReactNode }
  className?: string
}) {
  const router = useRouter()
  const [page, setPage] = useState(0)
  const pageCount = Math.max(Math.ceil(rows.length / pageSize), 1)
  const current = Math.min(page, pageCount - 1)
  const visible = rows.slice(current * pageSize, current * pageSize + pageSize)
  const interactive = Boolean(getRowHref || onRowClick)

  function activate(row: T) {
    if (onRowClick) onRowClick(row)
    else if (getRowHref) router.push(getRowHref(row))
  }

  return (
    <div className={cn('flex flex-col rounded-xl border border-border bg-card text-card-foreground', className)}>
      {toolbar && <div className="flex flex-col gap-3 border-b border-border p-4 md:flex-row md:items-center">{toolbar}</div>}

      {rows.length === 0 ? (
        <EmptyState title={empty?.title ?? 'Nothing here yet'} description={empty?.description} action={empty?.action} />
      ) : (
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  className={cn('h-10 px-4 text-xs font-medium text-muted-foreground', col.align === 'right' && 'text-right', col.className)}
                >
                  {col.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((row) => (
              <TableRow
                key={getRowId(row)}
                tabIndex={interactive ? 0 : undefined}
                onClick={interactive ? () => activate(row) : undefined}
                onKeyDown={
                  interactive
                    ? (e) => {
                        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault()
                          activate(row)
                        }
                      }
                    : undefined
                }
                className={cn(interactive && 'cursor-pointer focus-visible:bg-muted/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring')}
              >
                {columns.map((col) => (
                  <TableCell key={col.key} className={cn('px-4 py-3', col.align === 'right' && 'text-right tabular-nums', col.className)}>
                    {col.cell(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {rows.length > pageSize && (
        <div className="flex items-center justify-between gap-4 border-t border-border px-4 py-3 text-xs text-muted-foreground">
          <p className="tabular-nums">
            Showing {current * pageSize + 1}–{Math.min((current + 1) * pageSize, rows.length)} of {rows.length}
          </p>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon-sm" onClick={() => setPage(current - 1)} disabled={current === 0} aria-label="Previous page">
              <ChevronLeft />
            </Button>
            <span className="px-2 tabular-nums">
              {current + 1} / {pageCount}
            </span>
            <Button variant="outline" size="icon-sm" onClick={() => setPage(current + 1)} disabled={current >= pageCount - 1} aria-label="Next page">
              <ChevronRight />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
