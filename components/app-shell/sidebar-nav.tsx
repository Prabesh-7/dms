'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import type { NavGroup } from './nav-config'

export function isActive(pathname: string, href: string) {
  if (href === '/admin') return pathname === '/admin'
  return pathname === href || pathname.startsWith(`${href}/`)
}

/**
 * `compact` forces icon-only. When not compact, labels appear from `lg` up
 * (unless `alwaysExpanded`, used inside the mobile drawer).
 */
export function SidebarNav({
  groups,
  compact,
  alwaysExpanded = false,
  onNavigate,
}: {
  groups: NavGroup[]
  compact: boolean
  alwaysExpanded?: boolean
  onNavigate?: () => void
}) {
  const pathname = usePathname()
  const label = alwaysExpanded ? 'inline' : compact ? 'sr-only' : 'sr-only lg:not-sr-only'
  const heading = alwaysExpanded ? 'block' : compact ? 'hidden' : 'hidden lg:block'
  const layout = alwaysExpanded ? 'justify-start' : compact ? 'justify-center' : 'justify-center lg:justify-start'
  const divider = alwaysExpanded ? 'hidden' : compact ? 'block' : 'block lg:hidden'

  return (
    <nav aria-label="Main" className="flex flex-col gap-4">
      {groups.map((group, i) => (
        <div key={group.label ?? i} className="flex flex-col gap-0.5">
          {group.label && (
            <>
              <p className={cn('px-3 pb-1 text-xs font-medium text-muted-foreground', heading)}>{group.label}</p>
              {i > 0 && <div aria-hidden className={cn('mx-3 mb-1 h-px bg-border', divider)} />}
            </>
          )}
          {group.items.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                title={item.label}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex h-9 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors',
                  layout,
                  active
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <item.icon className="size-4 shrink-0" aria-hidden />
                <span className={cn('truncate', label)}>{item.label}</span>
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
