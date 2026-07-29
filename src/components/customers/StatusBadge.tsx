import type { CustomerStatus } from '@/types/customer'
import { statusLabels } from '@/utils/formatters'
import { cn } from '@/lib/utils'

const statusDot: Record<CustomerStatus, string> = {
  active: 'bg-emerald-500',
  inactive: 'bg-zinc-400',
  lead: 'bg-sky-500',
  prospect: 'bg-amber-500',
}

interface StatusBadgeProps {
  status: CustomerStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-foreground ring-1 ring-border/60',
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', statusDot[status])} />
      {statusLabels[status]}
    </span>
  )
}
