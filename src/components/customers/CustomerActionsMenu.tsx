import {
  Eye,
  Pencil,
  Copy,
  Archive,
  Trash2,
  MoreHorizontal,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useCustomerStore } from '@/hooks/useCustomerStore'

interface CustomerActionsMenuProps {
  customerId: string
  onView?: () => void
}

export function CustomerActionsMenu({ customerId, onView }: CustomerActionsMenuProps) {
  const openDrawer = useCustomerStore((s) => s.openDrawer)
  const openEditModal = useCustomerStore((s) => s.openEditModal)
  const duplicateCustomerById = useCustomerStore((s) => s.duplicateCustomerById)
  const archiveCustomer = useCustomerStore((s) => s.archiveCustomer)
  const deleteCustomer = useCustomerStore((s) => s.deleteCustomer)

  const handleView = () => {
    if (onView) {
      onView()
    } else {
      openDrawer(customerId)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground opacity-60 transition-opacity hover:text-foreground group-hover:opacity-100 data-[state=open]:opacity-100"
          onClick={(e) => e.stopPropagation()}
        >
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem onClick={handleView}>
          <Eye className="h-4 w-4" />
          View
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => openEditModal(customerId)}
        >
          <Pencil className="h-4 w-4" />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => {
            duplicateCustomerById(customerId)
            toast.success('Customer duplicated')
          }}
        >
          <Copy className="h-4 w-4" />
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            archiveCustomer(customerId)
            toast.success('Customer archived')
          }}
        >
          <Archive className="h-4 w-4" />
          Archive
        </DropdownMenuItem>
        <DropdownMenuItem
          destructive
          onClick={() => {
            deleteCustomer(customerId)
            toast.success('Customer deleted')
          }}
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
