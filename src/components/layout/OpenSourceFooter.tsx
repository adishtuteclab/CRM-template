import { ExternalLink, Heart } from 'lucide-react'
import { siteConfig } from '@/config/site'

export function OpenSourceFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/50">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:flex-row sm:px-6 lg:px-8 sm:text-left">
        <div>
          <p className="text-sm font-medium">{siteConfig.name}</p>
          <p className="text-xs text-muted-foreground">
            Part of {siteConfig.series} · {siteConfig.license} License · Open Source
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={siteConfig.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border/60 bg-background px-3 py-1.5 text-xs font-medium transition-colors hover:bg-muted"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Star on GitHub
          </a>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            Built for developers <Heart className="h-3 w-3 text-rose-500" />
          </span>
        </div>
      </div>
    </footer>
  )
}
