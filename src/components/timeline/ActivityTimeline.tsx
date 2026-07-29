import {
  Phone,
  Video,
  Mail,
  StickyNote,
  CheckSquare,
  Plus,
  type LucideIcon,
} from 'lucide-react'
import { useMemo } from 'react'
import type { Activity, ActivityType } from '@/types/customer'
import { formatDateTime } from '@/utils/formatters'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { useCustomerStore } from '@/hooks/useCustomerStore'
import { cn } from '@/lib/utils'

const activityConfig: Record<
  ActivityType,
  { icon: LucideIcon; color: string; bg: string }
> = {
  call: { icon: Phone, color: 'text-sky-500', bg: 'bg-sky-500/10' },
  meeting: { icon: Video, color: 'text-violet-500', bg: 'bg-violet-500/10' },
  email: { icon: Mail, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  note: { icon: StickyNote, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  task: { icon: CheckSquare, color: 'text-rose-500', bg: 'bg-rose-500/10' },
}

function ActivityItem({ activity }: { activity: Activity }) {
  const config = activityConfig[activity.type]
  const Icon = config.icon

  return (
    <div className="relative flex gap-3 pb-6 last:pb-0">
      <div className="absolute left-[15px] top-8 h-[calc(100%-1.5rem)] w-px bg-border/60" />
      <div
        className={cn(
          'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-1 ring-border/60',
          config.bg,
        )}
      >
        <Icon className={cn('h-3.5 w-3.5', config.color)} />
      </div>
      <div className="min-w-0 flex-1 pt-0.5">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <p className="text-[13px] font-medium">{activity.title}</p>
          <span className="text-[11px] text-muted-foreground">
            {formatDateTime(activity.timestamp)}
          </span>
        </div>
        <p className="mt-0.5 text-[13px] text-muted-foreground">{activity.description}</p>
        <p className="mt-1 text-[11px] text-muted-foreground">by {activity.user}</p>
      </div>
    </div>
  )
}

interface ActivityTimelineProps {
  customerId: string
}

export function ActivityTimeline({ customerId }: ActivityTimelineProps) {
  const allActivities = useCustomerStore((s) => s.activities)
  const openAddActivityModal = useCustomerStore((s) => s.openAddActivityModal)

  const activities = useMemo(
    () =>
      allActivities
        .filter((a) => a.customerId === customerId)
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()),
    [allActivities, customerId],
  )

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          {activities.length} {activities.length === 1 ? 'entry' : 'entries'}
        </p>
        <Button
          size="sm"
          variant="outline"
          className="h-8 gap-1.5 text-xs"
          onClick={() => openAddActivityModal(customerId)}
        >
          <Plus className="h-3.5 w-3.5" />
          Log activity
        </Button>
      </div>

      {activities.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border/60 py-8 text-center">
          <p className="text-sm text-muted-foreground">No activity recorded yet.</p>
          <Button
            size="sm"
            variant="link"
            className="mt-1 h-auto p-0 text-xs"
            onClick={() => openAddActivityModal(customerId)}
          >
            Log the first activity
          </Button>
        </div>
      ) : (
        <ScrollArea className="h-[280px] pr-3">
          <div>
            {activities.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  )
}
