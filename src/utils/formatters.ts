import type { Customer, CustomerStatus, CustomerTag, SortField, SortDirection } from '@/types/customer'

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(dateString: string): string {
  if (!dateString) return '—'
  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateString))
}

export function formatRelativeTime(dateString: string): string {
  if (!dateString) return '—'
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
  return formatDate(dateString)
}

export function formatDateTime(dateString: string): string {
  if (!dateString) return '—'
  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(dateString))
}

export const statusLabels: Record<CustomerStatus, string> = {
  active: 'Active',
  inactive: 'Inactive',
  lead: 'Lead',
  prospect: 'Prospect',
}

export const statusColors: Record<CustomerStatus, string> = {
  active: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
  inactive: 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-500/20',
  lead: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20',
  prospect: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20',
}

export function filterCustomers(
  customers: Customer[],
  search: string,
  status: CustomerStatus | 'all',
  tags: CustomerTag[],
): Customer[] {
  const query = search.toLowerCase().trim()

  return customers.filter((customer) => {
    if (customer.archived) return false

    const matchesSearch =
      !query ||
      customer.name.toLowerCase().includes(query) ||
      customer.email.toLowerCase().includes(query) ||
      customer.company.toLowerCase().includes(query) ||
      customer.phone.includes(query)

    const matchesStatus = status === 'all' || customer.status === status

    const matchesTags =
      tags.length === 0 || tags.some((tag) => customer.tags.includes(tag))

    return matchesSearch && matchesStatus && matchesTags
  })
}

export function sortCustomers(
  customers: Customer[],
  field: SortField,
  direction: SortDirection,
): Customer[] {
  return [...customers].sort((a, b) => {
    let comparison = 0

    switch (field) {
      case 'name':
        comparison = a.name.localeCompare(b.name)
        break
      case 'company':
        comparison = a.company.localeCompare(b.company)
        break
      case 'email':
        comparison = a.email.localeCompare(b.email)
        break
      case 'status':
        comparison = a.status.localeCompare(b.status)
        break
      case 'lastActivity':
        comparison =
          new Date(a.lastActivity).getTime() - new Date(b.lastActivity).getTime()
        break
      case 'revenue':
        comparison = a.revenue - b.revenue
        break
    }

    return direction === 'asc' ? comparison : -comparison
  })
}

export function paginateCustomers<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize
  return items.slice(start, start + pageSize)
}

export function computeDashboardStats(customers: Customer[]) {
  const active = customers.filter((c) => c.status === 'active' && !c.archived)
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const newCustomers = customers.filter(
    (c) => !c.archived && new Date(c.createdAt) >= thirtyDaysAgo,
  )

  const revenue = customers
    .filter((c) => !c.archived)
    .reduce((sum, c) => sum + c.revenue, 0)

  const leads = customers.filter(
    (c) => !c.archived && (c.status === 'lead' || c.status === 'prospect'),
  ).length
  const converted = customers.filter(
    (c) => !c.archived && c.status === 'active',
  ).length
  const conversionRate = leads + converted > 0 ? (converted / (leads + converted)) * 100 : 0

  return {
    totalCustomers: customers.filter((c) => !c.archived).length,
    activeCustomers: active.length,
    newCustomers: newCustomers.length,
    revenue,
    conversionRate,
  }
}

export function duplicateCustomer(customer: Customer): Customer {
  return {
    ...customer,
    id: crypto.randomUUID(),
    name: `${customer.name} (Copy)`,
    email: `copy-${Date.now()}@example.com`,
    createdAt: new Date().toISOString(),
    lastActivity: new Date().toISOString(),
  }
}
