import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { InventoryView } from '@/components/inventory/inventory-view'

export const metadata: Metadata = { title: 'Inventory' }

export default function InventoryPage() {
  return (
    <>
      <PageHeader title="Inventory" description="Supplies, stock levels and reorder alerts." />
      <InventoryView />
    </>
  )
}
