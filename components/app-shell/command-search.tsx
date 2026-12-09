'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { CornerDownLeft, Search, User } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { patients } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import type { NavGroup } from './nav-config'

type Result = { id: string; label: string; detail: string; href: string; kind: 'page' | 'patient' }

export function CommandSearch({ groups, includePatients }: { groups: NavGroup[]; includePatients: boolean }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const results = useMemo<Result[]>(() => {
    const q = query.trim().toLowerCase()
    const pages: Result[] = groups
      .flatMap((g) => g.items.map((i) => ({ ...i, group: g.label ?? 'General' })))
      .filter((i) => !q || i.label.toLowerCase().includes(q))
      .map((i) => ({ id: i.href, label: i.label, detail: i.group, href: i.href, kind: 'page' }))
    const people: Result[] = includePatients
      ? patients
          .filter((p) => q && (p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.phone.includes(q)))
          .slice(0, 6)
          .map((p) => ({ id: p.id, label: p.name, detail: `${p.id} · ${p.phone}`, href: `/patients/${p.id}`, kind: 'patient' }))
      : []
    return [...people, ...pages].slice(0, 10)
  }, [query, groups, includePatients])

  function go(r: Result | undefined) {
    if (!r) return
    setOpen(false)
    setQuery('')
    router.push(r.href)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-9 w-full max-w-sm items-center gap-2 rounded-lg border border-border bg-background px-3 text-sm text-muted-foreground transition-colors hover:bg-muted"
      >
        <Search className="size-4 shrink-0" aria-hidden />
        <span className="flex-1 truncate text-left">{includePatients ? 'Search patients, pages…' : 'Search…'}</span>
        <kbd className="hidden rounded border border-border bg-card px-1.5 font-sans text-xs sm:inline">⌘K</kbd>
      </button>

      <Dialog
        open={open}
        onOpenChange={(o) => {
          setOpen(o)
          if (!o) setQuery('')
        }}
      >
        <DialogContent showCloseButton={false} className="top-24 translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-lg">
          <DialogTitle className="sr-only">Search</DialogTitle>
          <div className="flex items-center gap-2 border-b border-border px-4">
            <Search className="size-4 text-muted-foreground" aria-hidden />
            <label htmlFor="command-search" className="sr-only">
              Search
            </label>
            <input
              id="command-search"
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActive(0)
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault()
                  setActive((a) => Math.min(a + 1, results.length - 1))
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault()
                  setActive((a) => Math.max(a - 1, 0))
                } else if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) {
                  e.preventDefault()
                  go(results[active])
                }
              }}
              placeholder={includePatients ? 'Search by patient name, ID or phone…' : 'Search pages…'}
              role="combobox"
              aria-expanded="true"
              aria-controls="command-results"
              aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
              className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground focus-visible:outline-none"
            />
          </div>
          <ul id="command-results" role="listbox" aria-label="Results" className="max-h-80 overflow-y-auto p-2">
            {results.length === 0 && <li className="px-3 py-8 text-center text-muted-foreground">No results for “{query}”.</li>}
            {results.map((r, i) => (
              <li
                key={r.id}
                id={`cmd-${r.id}`}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(r)}
                className={cn('flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2', i === active && 'bg-muted')}
              >
                <span className="flex size-7 items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
                  {r.kind === 'patient' ? <User className="size-3.5" aria-hidden /> : <Search className="size-3.5" aria-hidden />}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-medium">{r.label}</span>
                  <span className="truncate text-xs text-muted-foreground">{r.detail}</span>
                </span>
                {i === active && <CornerDownLeft className="size-3.5 text-muted-foreground" aria-hidden />}
              </li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>
    </>
  )
}
