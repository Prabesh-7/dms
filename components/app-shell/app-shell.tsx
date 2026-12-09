'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronsUpDown, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { branches, clinic } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Brand, BrandMark } from './brand'
import { CommandSearch } from './command-search'
import { adminNav, clinicNav } from './nav-config'
import { SidebarNav } from './sidebar-nav'
import { ThemeToggle } from './theme-toggle'
import { NewMenu, NotificationsMenu, UserMenu } from './topbar-menus'

function BranchSwitcher({ compact, alwaysExpanded }: { compact: boolean; alwaysExpanded?: boolean }) {
  const [branch, setBranch] = useState(clinic.branch)
  const show = alwaysExpanded ? 'flex' : compact ? 'hidden' : 'hidden lg:flex'
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className={cn('w-full items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-left transition-colors hover:bg-muted', show)}
          />
        }
      >
        <span className="flex min-w-0 flex-col leading-tight">
          <span className="truncate text-sm font-medium">{clinic.name}</span>
          <span className="truncate text-xs text-muted-foreground">{branch} branch</span>
        </span>
        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Branches</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={branch} onValueChange={(v) => setBranch(v as string)}>
            {branches.map((b) => (
              <DropdownMenuRadioItem key={b} value={b}>
                {b}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function AppShell({ variant, children }: { variant: 'clinic' | 'admin'; children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const groups = variant === 'clinic' ? clinicNav : adminNav
  const home = variant === 'clinic' ? '/dashboard' : '/admin'
  const subtitle = variant === 'admin' ? 'Platform Admin' : undefined

  const header = (compact: boolean, alwaysExpanded = false) => (
    <div className="flex flex-col gap-3">
      <Link href={home} className={cn('flex rounded-lg', alwaysExpanded ? '' : compact ? 'justify-center' : 'justify-center lg:justify-start')}>
        <span className="sr-only">DentaFlow home</span>
        <span className={alwaysExpanded ? 'flex' : compact ? 'hidden' : 'hidden lg:flex'}>
          <Brand subtitle={subtitle} />
        </span>
        <span className={alwaysExpanded ? 'hidden' : compact ? 'flex' : 'flex lg:hidden'}>
          <BrandMark />
        </span>
      </Link>
      {variant === 'admin' && (
        <span className={cn('w-fit rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary', alwaysExpanded ? '' : compact ? 'hidden' : 'hidden lg:inline')}>
          Platform Admin
        </span>
      )}
      {variant === 'clinic' && <BranchSwitcher compact={compact} alwaysExpanded={alwaysExpanded} />}
    </div>
  )

  return (
    <div className="flex min-h-svh bg-background">
      <aside
        className={cn(
          'sticky top-0 hidden h-svh shrink-0 flex-col gap-6 border-r border-border bg-card px-3 py-4 transition-[width] duration-200 md:flex print:hidden',
          collapsed ? 'w-16' : 'w-16 lg:w-60'
        )}
      >
        {header(collapsed)}
        <div className="-mx-3 flex-1 overflow-y-auto px-3">
          <SidebarNav groups={groups} compact={collapsed} />
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed((c) => !c)}
          className={cn('hidden text-muted-foreground lg:flex', collapsed ? 'justify-center' : 'justify-start')}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
        >
          {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
          {!collapsed && <span>Collapse</span>}
        </Button>
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 gap-6 px-3 py-4">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          {header(false, true)}
          <div className="flex-1 overflow-y-auto">
            <SidebarNav groups={groups} compact={false} alwaysExpanded onNavigate={() => setMobileOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-card px-4 md:px-6 print:hidden">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
            <Menu />
          </Button>
          <div className="flex min-w-0 flex-1">
            <CommandSearch groups={groups} includePatients={variant === 'clinic'} />
          </div>
          <div className="flex items-center gap-1">
            {variant === 'clinic' && <NewMenu />}
            <NotificationsMenu />
            <ThemeToggle />
            <UserMenu variant={variant} />
          </div>
        </header>
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8 print:max-w-none print:p-0">{children}</main>
      </div>
    </div>
  )
}
