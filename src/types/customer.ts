export type CustomerStatus = 'active' | 'inactive' | 'lead' | 'prospect'

export type CustomerTag = 'VIP' | 'Lead' | 'Customer' | 'Prospect' | 'Inactive'

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  company: string
  avatar?: string
  status: CustomerStatus
  tags: CustomerTag[]
  address: {
    street: string
    city: string
    state: string
    zip: string
    country: string
  }
  notes: string
  assignedSalesperson: string
  revenue: number
  lastPurchase: string
  lastActivity: string
  createdAt: string
  archived?: boolean
}

export type ActivityType = 'call' | 'meeting' | 'email' | 'note' | 'task'

export interface Activity {
  id: string
  customerId: string
  type: ActivityType
  title: string
  description: string
  user: string
  timestamp: string
}

export interface DashboardStats {
  totalCustomers: number
  activeCustomers: number
  newCustomers: number
  revenue: number
  conversionRate: number
}

export type SortField =
  | 'name'
  | 'company'
  | 'email'
  | 'status'
  | 'lastActivity'
  | 'revenue'

export type SortDirection = 'asc' | 'desc'

export interface CustomerFilters {
  search: string
  status: CustomerStatus | 'all'
  tags: CustomerTag[]
}

export interface AddCustomerFormData {
  name: string
  company: string
  email: string
  phone: string
  address: string
  status: CustomerStatus
  tags: CustomerTag[]
  notes: string
}

export interface AddActivityFormData {
  type: ActivityType
  title: string
  description: string
  user: string
}
