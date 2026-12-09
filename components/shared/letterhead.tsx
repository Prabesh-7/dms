import { BrandMark } from '@/components/app-shell/brand'
import { clinic } from '@/lib/mock-data'

export function Letterhead({ title, meta }: { title: string; meta: { label: string; value: string }[] }) {
  return (
    <header className="flex flex-col gap-6 border-b border-border pb-6 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex items-start gap-3">
        <BrandMark className="size-10" />
        <div className="flex flex-col text-sm">
          <span className="text-lg font-semibold">{clinic.name}</span>
          <span className="text-muted-foreground">{clinic.address}</span>
          <span className="text-muted-foreground">
            {clinic.phone} · {clinic.email}
          </span>
          <span className="text-muted-foreground">Reg. {clinic.registration}</span>
        </div>
      </div>
      <div className="flex flex-col gap-1 sm:items-end">
        <span className="text-xs font-semibold tracking-widest text-primary uppercase">{title}</span>
        <dl className="grid grid-cols-[auto_auto] gap-x-4 gap-y-0.5 text-sm">
          {meta.map((m) => (
            <div key={m.label} className="contents">
              <dt className="text-muted-foreground">{m.label}</dt>
              <dd className="text-right font-medium tabular-nums">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  )
}
