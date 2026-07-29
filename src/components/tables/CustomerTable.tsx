import { useMemo } from 'react'
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, Pencil } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Card } from '@/components/ui/card'
import { CustomerTableToolbar } from './CustomerTableToolbar'
import { CustomerActionsMenu } from '@/components/customers/CustomerActionsMenu'
import { CustomerTagList } from '@/components/customers/CustomerTagBadge'
import { StatusBadge } from '@/components/customers/StatusBadge'
import { NoResultsState } from '@/components/ui/no-results-state'
import { EmptyState } from '@/components/ui/empty-state'
import { useCustomerStore } from '@/hooks/useCustomerStore'
import {
  filterCustomers,
  sortCustomers,
  paginateCustomers,
  formatCurrency,
  formatRelativeTime,
} from '@/utils/formatters'
import type { SortField } from '@/types/customer'
import { cn } from '@/lib/utils'

interface CustomerTableProps {
  loading?: boolean
  onAddCustomer?: () => void
}

export function CustomerTable({ loading = false, onAddCustomer }: CustomerTableProps) {
  const customers = useCustomerStore((s) => s.customers)
  const filters = useCustomerStore((s) => s.filters)
  const sortField = useCustomerStore((s) => s.sortField)
  const sortDirection = useCustomerStore((s) => s.sortDirection)
  const currentPage = useCustomerStore((s) => s.currentPage)
  const pageSize = useCustomerStore((s) => s.pageSize)
  const selectedIds = useCustomerStore((s) => s.selectedIds)
  const setSort = useCustomerStore((s) => s.setSort)
  const setPage = useCustomerStore((s) => s.setPage)
  const toggleSelection = useCustomerStore((s) => s.toggleSelection)
  const selectAll = useCustomerStore((s) => s.selectAll)
  const clearSelection = useCustomerStore((s) => s.clearSelection)
  const openDrawer = useCustomerStore((s) => s.openDrawer)
  const openEditModal = useCustomerStore((s) => s.openEditModal)
  const openAddModal = useCustomerStore((s) => s.openAddModal)

  const handleAdd = onAddCustomer ?? openAddModal

  const filtered = useMemo(
    () => filterCustomers(customers, filters.search, filters.status, filters.tags),
    [customers, filters],
  )

  const sorted = useMemo(
    () => sortCustomers(filtered, sortField, sortDirection),
    [filtered, sortField, sortDirection],
  )

  const paginated = useMemo(
    () => paginateCustomers(sorted, currentPage, pageSize),
    [sorted, currentPage, pageSize],
  )

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const pageIds = paginated.map((c) => c.id)
  const allPageSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id))

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ArrowUpDown className="ml-1 inline h-3 w-3 opacity-30" />
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="ml-1 inline h-3 w-3 text-foreground" />
    ) : (
      <ArrowDown className="ml-1 inline h-3 w-3 text-foreground" />
    )
  }

  const SortableHead = ({
    field,
    children,
    className,
    align,
  }: {
    field: SortField
    children: React.ReactNode
    className?: string
    align?: 'left' | 'right'
  }) => (
    <TableHead className={cn(align === 'right' && 'text-right', className)}>
      <button
        type="button"
        className={cn(
          'inline-flex items-center transition-colors hover:text-foreground',
          align === 'right' && 'ml-auto',
        )}
        onClick={() => setSort(field)}
      >
        {children}
        <SortIcon field={field} />
      </button>
    </TableHead>
  )

  if (!loading && customers.filter((c) => !c.archived).length === 0) {
    return (
      <Card className="border-border/60 p-8 shadow-sm">
        <EmptyState onAction={handleAdd} />
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden border-border/60 shadow-sm">
      <div className="border-b border-border/60 bg-card px-4 py-3.5 sm:px-5">
        <CustomerTableToolbar onAddCustomer={handleAdd} />
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <Table>
          <TableHeader>
            <TableRow className="border-border/60 hover:bg-transparent">
              <TableHead className="w-10 pl-4">
                <Checkbox
                  checked={allPageSelected}
                  onCheckedChange={(checked) => {
                    if (checked) selectAll(pageIds)
                    else clearSelection()
                  }}
                  aria-label="Select all"
                />
              </TableHead>
              <SortableHead field="name" className="min-w-[180px]">
                Name
              </SortableHead>
              <SortableHead field="company" className="hidden md:table-cell min-w-[130px]">
                Company
              </SortableHead>
              <SortableHead field="email" className="hidden lg:table-cell min-w-[160px]">
                Email
              </SortableHead>
              <TableHead className="hidden xl:table-cell">Phone</TableHead>
              <SortableHead field="status" className="hidden sm:table-cell">
                Status
              </SortableHead>
              <TableHead className="hidden lg:table-cell">Tags</TableHead>
              <SortableHead field="lastActivity" className="hidden md:table-cell">
                Last activity
              </SortableHead>
              <SortableHead field="revenue" className="hidden sm:table-cell" align="right">
                Revenue
              </SortableHead>
              <TableHead className="w-20 pr-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading &&
              Array.from({ length: 6 }).map((_, i) => (
                <TableRow key={i} className="border-border/60">
                  <TableCell className="pl-4"><Skeleton className="h-4 w-4" /></TableCell>
                  <TableCell>
                    <Skeleton className="h-3.5 w-28" />
                  </TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-3.5 w-24" /></TableCell>
                  <TableCell className="hidden lg:table-cell"><Skeleton className="h-3.5 w-32" /></TableCell>
                  <TableCell className="hidden xl:table-cell"><Skeleton className="h-3.5 w-24" /></TableCell>
                  <TableCell className="hidden sm:table-cell"><Skeleton className="h-5 w-14 rounded-md" /></TableCell>
                  <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-16" /></TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-3.5 w-16" /></TableCell>
                  <TableCell className="hidden sm:table-cell"><Skeleton className="ml-auto h-3.5 w-14" /></TableCell>
                  <TableCell />
                </TableRow>
              ))}

            {!loading && paginated.length === 0 && (
              <TableRow>
                <TableCell colSpan={10} className="h-40">
                  <NoResultsState query={filters.search} />
                </TableCell>
              </TableRow>
            )}

            {!loading &&
              paginated.map((customer) => (
                <TableRow
                  key={customer.id}
                  className="group cursor-pointer border-border/60"
                  data-state={selectedIds.includes(customer.id) ? 'selected' : undefined}
                  onClick={() => openDrawer(customer.id)}
                >
                  <TableCell className="pl-4" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedIds.includes(customer.id)}
                      onCheckedChange={() => toggleSelection(customer.id)}
                      aria-label={`Select ${customer.name}`}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="min-w-0">
                      <p className="truncate font-medium leading-tight">{customer.name}</p>
                      <p className="truncate text-[11px] text-muted-foreground md:hidden">
                        {customer.company}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    <span className="truncate">{customer.company}</span>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <span className="truncate text-muted-foreground">{customer.email}</span>
                  </TableCell>
                  <TableCell className="hidden xl:table-cell tabular-nums text-muted-foreground">
                    {customer.phone}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <StatusBadge status={customer.status} />
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <CustomerTagList tags={customer.tags} max={2} />
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {formatRelativeTime(customer.lastActivity)}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-right font-medium tabular-nums">
                    {formatCurrency(customer.revenue)}
                  </TableCell>
                  <TableCell className="pr-4" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-0.5">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                        title="Edit customer"
                        onClick={() => openEditModal(customer.id)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span className="sr-only">Edit</span>
                      </Button>
                      <CustomerActionsMenu customerId={customer.id} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>

      {!loading && sorted.length > 0 && (
        <div className="flex flex-col gap-2 border-t border-border/60 bg-muted/20 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-xs text-muted-foreground">
            {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, sorted.length)} of{' '}
            {sorted.length} customers
          </p>
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              className="h-8 border-border/60 bg-background"
              disabled={currentPage <= 1}
              onClick={() => setPage(currentPage - 1)}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </Button>
            <span className="min-w-[80px] text-center text-xs text-muted-foreground">
              {currentPage} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              className="h-8 border-border/60 bg-background"
              disabled={currentPage >= totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      )}
    </Card>
  )
}
