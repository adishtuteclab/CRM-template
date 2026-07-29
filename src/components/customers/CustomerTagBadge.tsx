import type { CustomerTag } from '@/types/customer'
import { cn } from '@/lib/utils'

const tagStyles: Record<CustomerTag, string> = {
  VIP: 'bg-violet-500/10 text-violet-700 ring-violet-500/20 dark:text-violet-300',
  Lead: 'bg-sky-500/10 text-sky-700 ring-sky-500/20 dark:text-sky-300',
  Customer: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-300',
  Prospect: 'bg-amber-500/10 text-amber-700 ring-amber-500/20 dark:text-amber-300',
  Inactive: 'bg-zinc-500/10 text-zinc-600 ring-zinc-500/20 dark:text-zinc-400',
}

interface CustomerTagBadgeProps {
  tag: CustomerTag
  className?: string
  size?: 'sm' | 'md'
}

export function CustomerTagBadge({ tag, className, size = 'sm' }: CustomerTagBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-md font-medium ring-1 ring-inset',
        size === 'sm' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-xs',
        tagStyles[tag],
        className,
      )}
    >
      {tag}
    </span>
  )
}

interface CustomerTagListProps {
  tags: CustomerTag[]
  max?: number
  className?: string
}

export function CustomerTagList({ tags, max = 2, className }: CustomerTagListProps) {
  const visible = tags.slice(0, max)
  const remaining = tags.length - max

  return (
    <div className={cn('flex items-center gap-1 overflow-hidden', className)}>
      {visible.map((tag) => (
        <CustomerTagBadge key={tag} tag={tag} />
      ))}
      {remaining > 0 && (
        <span className="shrink-0 text-[10px] font-medium text-muted-foreground">
          +{remaining}
        </span>
      )}
    </div>
  )
}
