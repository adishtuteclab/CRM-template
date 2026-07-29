import { Search, SlidersHorizontal, Plus, Archive, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useCustomerStore, ALL_TAGS } from '@/hooks/useCustomerStore'
import type { CustomerStatus, CustomerTag } from '@/types/customer'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

interface CustomerTableToolbarProps {
  onAddCustomer?: () => void
}

export function CustomerTableToolbar({ onAddCustomer }: CustomerTableToolbarProps) {
  const filters = useCustomerStore((s) => s.filters)
  const setFilters = useCustomerStore((s) => s.setFilters)
  const selectedIds = useCustomerStore((s) => s.selectedIds)
  const clearSelection = useCustomerStore((s) => s.clearSelection)
  const bulkArchive = useCustomerStore((s) => s.bulkArchive)
  const bulkDelete = useCustomerStore((s) => s.bulkDelete)
  const openAddModal = useCustomerStore((s) => s.openAddModal)

  const handleAdd = onAddCustomer ?? openAddModal

  const toggleTagFilter = (tag: CustomerTag) => {
    const next = filters.tags.includes(tag)
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag]
    setFilters({ tags: next })
  }

  const hasActiveFilters =
    filters.tags.length > 0 || filters.status !== 'all' || filters.search.length > 0

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, email, or company..."
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className="h-9 border-border/60 bg-background pl-9 shadow-sm"
          />
        </div>

        <div className="flex items-center gap-2">
          <Select
            value={filters.status}
            onValueChange={(v) => setFilters({ status: v as CustomerStatus | 'all' })}
          >
            <SelectTrigger className="h-9 w-[130px] gap-2 border-border/60 bg-background shadow-sm">
              <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
              <SelectItem value="lead">Lead</SelectItem>
              <SelectItem value="prospect">Prospect</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={handleAdd} size="sm" className="h-9 gap-1.5 shadow-sm">
            <Plus className="h-4 w-4" />
            Add customer
          </Button>
        </div>
      </div>

      {/* Compact tag filter chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        {ALL_TAGS.map((tag) => {
          const active = filters.tags.includes(tag)
          return (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTagFilter(tag)}
              className={cn(
                'rounded-md px-2.5 py-1 text-[11px] font-medium transition-all ring-1 ring-inset',
                active
                  ? 'bg-primary text-primary-foreground ring-primary'
                  : 'bg-muted/50 text-muted-foreground ring-border/60 hover:bg-muted hover:text-foreground',
              )}
            >
              {tag}
            </button>
          )
        })}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => setFilters({ search: '', status: 'all', tags: [] })}
            className="ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
          >
            <X className="h-3 w-3" />
            Clear
          </button>
        )}
      </div>

      {selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2">
          <span className="text-xs font-medium text-primary">
            {selectedIds.length} selected
          </span>
          <div className="h-3 w-px bg-border" />
          <Button
            variant="ghost"
            size="sm"
            className="h-7 gap-1.5 text-xs"
            onClick={() => {
              bulkArchive()
              toast.success(`${selectedIds.length} customers archived`)
            }}
          >
            <Archive className="h-3.5 w-3.5" />
            Archive
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 gap-1.5 text-xs text-destructive hover:text-destructive"
            onClick={() => {
              bulkDelete()
              toast.success(`${selectedIds.length} customers deleted`)
            }}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </Button>
          <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={clearSelection}>
            Cancel
          </Button>
        </div>
      )}
    </div>
  )
}
