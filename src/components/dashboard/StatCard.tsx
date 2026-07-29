import type { LucideIcon } from 'lucide-react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useCountUp } from '@/hooks/useCountUp'
import { cn } from '@/lib/utils'

interface StatCardProps {
  title: string
  value: number
  icon: LucideIcon
  format?: 'number' | 'currency' | 'percent'
  trend?: string
  trendUp?: boolean
  loading?: boolean
  index?: number
}

export function StatCard({
  title,
  value,
  icon: Icon,
  format = 'number',
  trend,
  trendUp = true,
  loading = false,
}: StatCardProps) {
  const decimals = format === 'percent' ? 1 : 0
  const animatedValue = useCountUp(value, 1000, !loading, decimals)

  const displayValue = () => {
    if (format === 'currency') {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(animatedValue)
    }
    if (format === 'percent') {
      return `${animatedValue.toFixed(1)}%`
    }
    return animatedValue.toLocaleString()
  }

  if (loading) {
    return (
      <Card className="border-border/60 shadow-sm">
        <CardContent className="p-5">
          <Skeleton className="h-3.5 w-20" />
          <Skeleton className="mt-3 h-7 w-24" />
          <Skeleton className="mt-2 h-3 w-16" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/60 shadow-sm transition-shadow hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[13px] font-medium text-muted-foreground">{title}</p>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/8 ring-1 ring-primary/10">
            <Icon className="h-4 w-4 text-primary" />
          </div>
        </div>
        <p className="mt-2.5 text-2xl font-semibold tracking-tight tabular-nums">
          {displayValue()}
        </p>
        {trend && (
          <div className="mt-1.5 flex items-center gap-1">
            {trendUp ? (
              <TrendingUp className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <TrendingDown className="h-3 w-3 text-rose-500" />
            )}
            <span
              className={cn(
                'text-xs font-medium',
                trendUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground',
              )}
            >
              {trend}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
