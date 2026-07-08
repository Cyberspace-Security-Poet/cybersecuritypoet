import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { BlogPostMeta } from "@/lib/data/types"

interface BlogNavProps {
  prev: BlogPostMeta | null
  next: BlogPostMeta | null
}

export function BlogNav({ prev, next }: BlogNavProps) {
  if (!prev && !next) return null

  return (
    <nav className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-16 pt-8 border-t border-border/30">
      {prev ? (
        <Link
          href={`/blog/${prev.slug}`}
          className="group flex items-center gap-3 p-4 bg-card/60 border border-border/60 hover:border-primary/50 transition-all"
        >
          <ChevronLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
          <div className="min-w-0">
            <span className="text-xs text-muted-foreground font-mono">上一篇</span>
            <p
              className="text-sm text-foreground group-hover:text-primary transition-colors truncate"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {prev.title}
            </p>
          </div>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={`/blog/${next.slug}`}
          className="group flex items-center justify-end gap-3 p-4 bg-card/60 border border-border/60 hover:border-primary/50 transition-all text-right"
        >
          <div className="min-w-0">
            <span className="text-xs text-muted-foreground font-mono">下一篇</span>
            <p
              className="text-sm text-foreground group-hover:text-primary transition-colors truncate"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {next.title}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
        </Link>
      ) : (
        <div />
      )}
    </nav>
  )
}
