'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { CalendarPlus, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FilterSelect } from '@/components/shared/filter-select'
import { StatusBadge, toneByStatusClass } from '@/components/shared/status-badge'
import { EmptyState } from '@/components/shared/empty-state'
import { NewAppointmentDialog } from '@/components/dialogs/new-appointment-dialog'
import { TODAY, appointments, dentistName, dentists } from '@/lib/mock-data'
import { addMinutes, formatTime } from '@/lib/format'
import { cn } from '@/lib/utils'

const START_HOUR = 8
const END_HOUR = 18
const HOUR_PX = 64

function shiftDate(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00`)
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

function weekOf(iso: string) {
  const d = new Date(`${iso}T00:00:00`)
  const monday = shiftDate(iso, -((d.getDay() + 6) % 7))
  return Array.from({ length: 6 }, (_, i) => shiftDate(monday, i))
}

const dayFmt = new Intl.DateTimeFormat('en-US', { weekday: 'short' })
const longFmt = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

export function AppointmentsView() {
  const [date, setDate] = useState(TODAY)
  const [dentist, setDentist] = useState('all')
  const [view, setView] = useState<'day' | 'list'>('day')
  const [booking, setBooking] = useState<{ time: string } | null>(null)

  const rooms = useMemo(() => [...new Set(appointments.map((a) => a.room))].sort(), [])
  const dayAppts = appointments
    .filter((a) => a.date === date && (dentist === 'all' || a.dentistId === dentist))
    .sort((a, b) => a.start.localeCompare(b.start))
  const week = weekOf(date)
  const hours = Array.from({ length: END_HOUR - START_HOUR }, (_, i) => START_HOUR + i)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" aria-label="Previous week" onClick={() => setDate(shiftDate(date, -7))}>
            <ChevronLeft />
          </Button>
          <div className="flex gap-1 overflow-x-auto" role="group" aria-label="Select day">
            {week.map((d) => {
              const count = appointments.filter((a) => a.date === d).length
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDate(d)}
                  aria-pressed={d === date}
                  className={cn(
                    'flex min-w-12 flex-col items-center rounded-lg px-2 py-1.5 text-xs transition-colors',
                    d === date ? 'bg-primary text-primary-foreground' : 'hover:bg-muted',
                    d === TODAY && d !== date && 'text-primary'
                  )}
                >
                  <span className={d === date ? 'opacity-80' : 'text-muted-foreground'}>{dayFmt.format(new Date(`${d}T00:00:00`))}</span>
                  <span className="text-base font-semibold tabular-nums">{Number(d.slice(8))}</span>
                  <span className={cn('text-[10px]', d === date ? 'opacity-80' : 'text-muted-foreground')}>{count ? `${count} appt` : '—'}</span>
                </button>
              )
            })}
          </div>
          <Button variant="outline" size="icon" aria-label="Next week" onClick={() => setDate(shiftDate(date, 7))}>
            <ChevronRight />
          </Button>
          {date !== TODAY && (
            <Button variant="ghost" size="sm" onClick={() => setDate(TODAY)}>
              Today
            </Button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect label="Dentist" value={dentist} onChange={setDentist} options={[{ label: 'All dentists', value: 'all' }, ...dentists.map((d) => ({ label: d.name, value: d.id }))]} />
          <Tabs value={view} onValueChange={(v) => setView(v as 'day' | 'list')}>
            <TabsList>
              <TabsTrigger value="day">Day</TabsTrigger>
              <TabsTrigger value="list">List</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button onClick={() => setBooking({ time: '09:00' })}>
            <CalendarPlus data-icon="inline-start" />
            New appointment
          </Button>
        </div>
      </div>

      <h2 className="text-lg font-semibold">{longFmt.format(new Date(`${date}T00:00:00`))}</h2>

      {view === 'day' ? (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <div className="grid min-w-[40rem]" style={{ gridTemplateColumns: `4rem repeat(${rooms.length}, minmax(0, 1fr))` }}>
            <div className="border-b border-border" />
            {rooms.map((r) => (
              <div key={r} className="border-b border-l border-border px-3 py-2.5 text-sm font-medium">
                {r}
              </div>
            ))}
            <div className="relative" style={{ height: hours.length * HOUR_PX }}>
              {hours.map((h, i) => (
                <span key={h} className="absolute right-2 -translate-y-1/2 text-xs text-muted-foreground tabular-nums" style={{ top: i * HOUR_PX }}>
                  {i === 0 ? '' : formatTime(`${String(h).padStart(2, '0')}:00`)}
                </span>
              ))}
            </div>
            {rooms.map((room) => (
              <div key={room} className="relative border-l border-border" style={{ height: hours.length * HOUR_PX }}>
                {hours.map((h, i) => (
                  <button
                    key={h}
                    type="button"
                    aria-label={`Book ${room} at ${formatTime(`${String(h).padStart(2, '0')}:00`)}`}
                    onClick={() => setBooking({ time: `${String(h).padStart(2, '0')}:00` })}
                    className="absolute inset-x-0 border-t border-border transition-colors hover:bg-muted/60"
                    style={{ top: i * HOUR_PX, height: HOUR_PX }}
                  />
                ))}
                {dayAppts
                  .filter((a) => a.room === room)
                  .map((a) => {
                    const [hh, mm] = a.start.split(':').map(Number)
                    const top = (hh - START_HOUR + mm / 60) * HOUR_PX
                    return (
                      <Link
                        key={a.id}
                        href={`/patients/${a.patientId}`}
                        className={cn(
                          'absolute inset-x-1 flex flex-col overflow-hidden rounded-md border-l-2 px-2 py-1 text-xs transition-shadow hover:shadow-md',
                          toneByStatusClass(a.status)
                        )}
                        style={{ top: top + 1, height: (a.duration / 60) * HOUR_PX - 2 }}
                      >
                        <span className="truncate font-medium text-foreground">{a.patientName}</span>
                        <span className="truncate">
                          {formatTime(a.start)} · {a.procedure}
                        </span>
                      </Link>
                    )
                  })}
              </div>
            ))}
          </div>
        </div>
      ) : dayAppts.length === 0 ? (
        <div className="rounded-xl border border-border bg-card">
          <EmptyState title="No appointments" description="Nothing booked for this day." />
        </div>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card">
          {dayAppts.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center gap-4 px-5 py-3">
              <div className="flex w-28 flex-col text-sm tabular-nums">
                <span className="font-medium">{formatTime(a.start)}</span>
                <span className="text-xs text-muted-foreground">to {formatTime(addMinutes(a.start, a.duration))}</span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link href={`/patients/${a.patientId}`} className="truncate font-medium hover:underline">
                  {a.patientName}
                </Link>
                <span className="truncate text-xs text-muted-foreground">
                  {a.procedure} · {dentistName(a.dentistId)} · {a.room}
                </span>
              </div>
              <StatusBadge status={a.status} />
            </li>
          ))}
        </ul>
      )}

      <NewAppointmentDialog open={booking !== null} onOpenChange={(o) => !o && setBooking(null)} defaultDate={date} defaultTime={booking?.time} />
    </div>
  )
}
