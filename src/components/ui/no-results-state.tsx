import { SearchX } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NoResultsStateProps {
  query?: string
  className?: string
}

export function NoResultsState({ query, className }: NoResultsStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center px-6 py-12 text-center',
        className,
      )}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
        <SearchX className="h-6 w-6 text-muted-foreground" />
      </div>
      <h3 className="text-base font-semibold">No results found</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        {query
          ? `No customers match "${query}". Try adjusting your search or filters.`
          : 'No customers match your current filters.'}
      </p>
    </div>
  )
}
