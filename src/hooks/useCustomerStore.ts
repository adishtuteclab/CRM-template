import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { mockCustomers } from '@/data/mock-customers'
import { mockActivities } from '@/data/mock-activities'
import { duplicateCustomer, computeDashboardStats } from '@/utils/formatters'
import type {
  Customer,
  Activity,
  CustomerFilters,
  CustomerStatus,
  CustomerTag,
  SortField,
  SortDirection,
  AddCustomerFormData,
  AddActivityFormData,
} from '@/types/customer'

interface CustomerStore {
  customers: Customer[]
  activities: Activity[]
  selectedIds: string[]
  selectedCustomerId: string | null
  editingCustomerId: string | null
  activityCustomerId: string | null
  isDrawerOpen: boolean
  isAddModalOpen: boolean
  isEditModalOpen: boolean
  isAddActivityModalOpen: boolean
  isLoading: boolean
  hasError: boolean
  filters: CustomerFilters
  sortField: SortField
  sortDirection: SortDirection
  currentPage: number
  pageSize: number
  theme: 'light' | 'dark'

  setLoading: (loading: boolean) => void
  setError: (error: boolean) => void
  setFilters: (filters: Partial<CustomerFilters>) => void
  setSort: (field: SortField) => void
  setPage: (page: number) => void
  setPageSize: (size: number) => void
  toggleSelection: (id: string) => void
  selectAll: (ids: string[]) => void
  clearSelection: () => void
  openDrawer: (customerId: string) => void
  closeDrawer: () => void
  openAddModal: () => void
  closeAddModal: () => void
  openEditModal: (customerId: string) => void
  closeEditModal: () => void
  openAddActivityModal: (customerId: string) => void
  closeAddActivityModal: () => void
  addCustomer: (data: AddCustomerFormData) => void
  editCustomer: (id: string, data: AddCustomerFormData) => void
  addActivity: (customerId: string, data: AddActivityFormData) => void
  updateCustomer: (id: string, data: Partial<Customer>) => void
  duplicateCustomerById: (id: string) => void
  archiveCustomer: (id: string) => void
  deleteCustomer: (id: string) => void
  bulkArchive: () => void
  bulkDelete: () => void
  toggleTheme: () => void
  getDashboardStats: () => ReturnType<typeof computeDashboardStats>
  getCustomerById: (id: string) => Customer | undefined
  getActivitiesByCustomerId: (customerId: string) => Activity[]
}

export const useCustomerStore = create<CustomerStore>()(
  persist(
    (set, get) => ({
      customers: mockCustomers,
      activities: mockActivities,
      selectedIds: [],
      selectedCustomerId: null,
      editingCustomerId: null,
      activityCustomerId: null,
      isDrawerOpen: false,
      isAddModalOpen: false,
      isEditModalOpen: false,
      isAddActivityModalOpen: false,
      isLoading: false,
      hasError: false,
      filters: { search: '', status: 'all', tags: [] },
      sortField: 'lastActivity',
      sortDirection: 'desc',
      currentPage: 1,
      pageSize: 8,
      theme: 'light',

      setLoading: (isLoading) => set({ isLoading }),
      setError: (hasError) => set({ hasError }),

      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
          currentPage: 1,
        })),

      setSort: (field) =>
        set((state) => ({
          sortField: field,
          sortDirection:
            state.sortField === field && state.sortDirection === 'asc' ? 'desc' : 'asc',
        })),

      setPage: (currentPage) => set({ currentPage }),
      setPageSize: (pageSize) => set({ pageSize, currentPage: 1 }),

      toggleSelection: (id) =>
        set((state) => ({
          selectedIds: state.selectedIds.includes(id)
            ? state.selectedIds.filter((i) => i !== id)
            : [...state.selectedIds, id],
        })),

      selectAll: (ids) => set({ selectedIds: ids }),
      clearSelection: () => set({ selectedIds: [] }),

      openDrawer: (customerId) =>
        set({ selectedCustomerId: customerId, isDrawerOpen: true }),

      closeDrawer: () =>
        set({ isDrawerOpen: false, selectedCustomerId: null }),

      openAddModal: () => set({ isAddModalOpen: true }),
      closeAddModal: () => set({ isAddModalOpen: false }),

      openEditModal: (customerId) =>
        set({ editingCustomerId: customerId, isEditModalOpen: true }),

      closeEditModal: () =>
        set({ editingCustomerId: null, isEditModalOpen: false }),

      openAddActivityModal: (customerId) =>
        set({ activityCustomerId: customerId, isAddActivityModalOpen: true }),

      closeAddActivityModal: () =>
        set({ activityCustomerId: null, isAddActivityModalOpen: false }),

      addCustomer: (data) => {
        const newCustomer: Customer = {
          id: crypto.randomUUID(),
          name: data.name,
          company: data.company,
          email: data.email,
          phone: data.phone,
          status: data.status,
          tags: data.tags,
          notes: data.notes,
          address: {
            street: data.address,
            city: '',
            state: '',
            zip: '',
            country: '',
          },
          assignedSalesperson: 'Arjun Mehta',
          revenue: 0,
          lastPurchase: '',
          lastActivity: new Date().toISOString(),
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          customers: [newCustomer, ...state.customers],
          isAddModalOpen: false,
        }))
      },

      editCustomer: (id, data) => {
        const now = new Date().toISOString()
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === id
              ? {
                  ...c,
                  name: data.name,
                  company: data.company,
                  email: data.email,
                  phone: data.phone,
                  status: data.status,
                  tags: data.tags,
                  notes: data.notes,
                  address: { ...c.address, street: data.address },
                  lastActivity: now,
                }
              : c,
          ),
          isEditModalOpen: false,
          editingCustomerId: null,
        }))
      },

      addActivity: (customerId, data) => {
        const now = new Date().toISOString()
        const activity: Activity = {
          id: crypto.randomUUID(),
          customerId,
          type: data.type,
          title: data.title,
          description: data.description,
          user: data.user,
          timestamp: now,
        }
        set((state) => ({
          activities: [activity, ...state.activities],
          customers: state.customers.map((c) =>
            c.id === customerId ? { ...c, lastActivity: now } : c,
          ),
          isAddActivityModalOpen: false,
          activityCustomerId: null,
        }))
      },

      updateCustomer: (id, data) =>
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === id ? { ...c, ...data } : c,
          ),
        })),

      duplicateCustomerById: (id) => {
        const customer = get().customers.find((c) => c.id === id)
        if (!customer) return
        const copy = duplicateCustomer(customer)
        set((state) => ({
          customers: [copy, ...state.customers],
        }))
      },

      archiveCustomer: (id) =>
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === id ? { ...c, archived: true, status: 'inactive' as CustomerStatus } : c,
          ),
          selectedIds: state.selectedIds.filter((i) => i !== id),
        })),

      deleteCustomer: (id) =>
        set((state) => ({
          customers: state.customers.filter((c) => c.id !== id),
          activities: state.activities.filter((a) => a.customerId !== id),
          selectedIds: state.selectedIds.filter((i) => i !== id),
          isDrawerOpen:
            state.selectedCustomerId === id ? false : state.isDrawerOpen,
          selectedCustomerId:
            state.selectedCustomerId === id ? null : state.selectedCustomerId,
        })),

      bulkArchive: () =>
        set((state) => ({
          customers: state.customers.map((c) =>
            state.selectedIds.includes(c.id)
              ? { ...c, archived: true, status: 'inactive' as CustomerStatus }
              : c,
          ),
          selectedIds: [],
        })),

      bulkDelete: () =>
        set((state) => ({
          customers: state.customers.filter(
            (c) => !state.selectedIds.includes(c.id),
          ),
          activities: state.activities.filter(
            (a) => !state.selectedIds.includes(a.customerId),
          ),
          selectedIds: [],
        })),

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),

      getDashboardStats: () => computeDashboardStats(get().customers),

      getCustomerById: (id) => get().customers.find((c) => c.id === id),

      getActivitiesByCustomerId: (customerId) =>
        get()
          .activities.filter((a) => a.customerId === customerId)
          .sort(
            (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
          ),
    }),
    {
      name: 'crm-theme',
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
)

export const ALL_TAGS: CustomerTag[] = ['VIP', 'Lead', 'Customer', 'Prospect', 'Inactive']
