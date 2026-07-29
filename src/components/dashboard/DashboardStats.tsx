import { useMemo } from 'react'
import { Users, UserCheck, UserPlus, DollarSign, TrendingUp } from 'lucide-react'
import { StatCard } from './StatCard'
import { useCustomerStore } from '@/hooks/useCustomerStore'
import { EmptyState } from '@/components/ui/empty-state'
import { computeDashboardStats } from '@/utils/formatters'

interface DashboardStatsProps {
  loading?: boolean
}

export function DashboardStats({ loading = false }: DashboardStatsProps) {
  const customers = useCustomerStore((s) => s.customers)
  const stats = useMemo(() => computeDashboardStats(customers), [customers])
  const openAddModal = useCustomerStore((s) => s.openAddModal)

  const activeCustomers = customers.filter((c) => !c.archived)

  if (!loading && activeCustomers.length === 0) {
    return (
      <EmptyState
        title="Your CRM is empty"
        description="Add customers to see dashboard metrics and insights."
        onAction={openAddModal}
      />
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      <StatCard
        title="Total Customers"
        value={stats.totalCustomers}
        icon={Users}
        trend="+12% vs last month"
        loading={loading}
      />
      <StatCard
        title="Active Customers"
        value={stats.activeCustomers}
        icon={UserCheck}
        trend="+8% vs last month"
        loading={loading}
      />
      <StatCard
        title="New Customers"
        value={stats.newCustomers}
        icon={UserPlus}
        trend="Last 30 days"
        trendUp={false}
        loading={loading}
      />
      <StatCard
        title="Revenue"
        value={stats.revenue}
        icon={DollarSign}
        format="currency"
        trend="+23% vs last quarter"
        loading={loading}
      />
      <StatCard
        title="Conversion Rate"
        value={stats.conversionRate}
        icon={TrendingUp}
        format="percent"
        trend="Lead → active"
        trendUp={false}
        loading={loading}
      />
    </div>
  )
}
