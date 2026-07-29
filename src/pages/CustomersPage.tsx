import { useEffect, useState } from 'react'
import { DashboardStats } from '@/components/dashboard/DashboardStats'
import { CustomerTable } from '@/components/tables/CustomerTable'
import { CustomerDrawer } from '@/components/customers/CustomerDrawer'
import { AddCustomerModal } from '@/components/customers/AddCustomerModal'
import { EditCustomerModal } from '@/components/customers/EditCustomerModal'
import { AddActivityModal } from '@/components/customers/AddActivityModal'
import { OpenSourceFooter } from '@/components/layout/OpenSourceFooter'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { ErrorState } from '@/components/ui/error-state'
import { useCustomerStore } from '@/hooks/useCustomerStore'
import { Users, LayoutDashboard, ExternalLink } from 'lucide-react'
import { siteConfig } from '@/config/site'

export function CustomersPage() {
  const [loading, setLoading] = useState(true)
  const hasError = useCustomerStore((s) => s.hasError)
  const setError = useCustomerStore((s) => s.setError)
  const theme = useCustomerStore((s) => s.theme)
  const openAddModal = useCustomerStore((s) => s.openAddModal)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
  }, [theme])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  if (hasError) {
    return (
      <div className="min-h-screen bg-background p-6">
        <ErrorState onRetry={() => setError(false)} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Users className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-sm font-semibold leading-none">{siteConfig.name}</h1>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {siteConfig.series} · Open Source
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={siteConfig.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/60 bg-background px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
        {/* Page heading */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <LayoutDashboard className="h-3.5 w-3.5" />
              Dashboard
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">Overview</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Track customers, revenue, and conversion at a glance.
            </p>
          </div>
        </div>

        <DashboardStats loading={loading} />

        {/* Customers section */}
        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">Customers</h2>
              <p className="text-sm text-muted-foreground">
                Search, filter, and manage your contact list.
              </p>
            </div>
          </div>
          <CustomerTable loading={loading} onAddCustomer={openAddModal} />
        </div>
      </div>

      <CustomerDrawer />
      <AddCustomerModal />
      <EditCustomerModal />
      <AddActivityModal />
      <OpenSourceFooter />
    </div>
  )
}
