import Link from "next/link"
import { Calendar, Clock, Tag } from "lucide-react"
import type { BlogPostMeta } from "@/lib/data/types"

interface BlogCardProps {
  post: BlogPostMeta
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <article className="group relative h-full bg-card/60 border border-border/60 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
        {/* Top gradient border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Card content */}
        <div className="p-5 space-y-3">
          {/* Category + Date */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-primary border border-primary/30 px-2 py-0.5">
              {post.category}
            </span>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              {post.date}
            </div>
          </div>

          {/* Title */}
          <h3
            className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Tags + Reading time */}
          <div className="flex items-center justify-between pt-2 border-t border-border/40">
            <div className="flex items-center gap-1.5 flex-wrap">
              <Tag className="w-3 h-3 text-muted-foreground" />
              {post.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-xs text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              {post.readingTime}
            </div>
          </div>
        </div>

        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity" />
      </article>
    </Link>
  )
}
