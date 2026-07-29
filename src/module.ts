/**
 * Public module exports for developers copying this into their SaaS app.
 *
 * @example
 * import { CustomersPage, CustomerTable, useCustomerStore } from './module'
 */

export { CustomersPage } from '@/pages/CustomersPage'
export { CustomerTable, CustomerTableToolbar } from '@/components/tables'
export { DashboardStats, StatCard } from '@/components/dashboard'
export { ActivityTimeline } from '@/components/timeline'
export {
  CustomerDrawer,
  AddCustomerModal,
  EditCustomerModal,
  AddActivityModal,
  CustomerActionsMenu,
  CustomerTagBadge,
  CustomerTagList,
  StatusBadge,
} from '@/components/customers'
export { useCustomerStore, ALL_TAGS } from '@/hooks/useCustomerStore'
export { useCountUp } from '@/hooks/useCountUp'
export type * from '@/types/customer'
export { siteConfig } from '@/config/site'
