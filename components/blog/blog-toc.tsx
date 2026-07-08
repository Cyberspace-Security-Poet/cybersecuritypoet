"use client"

import { useEffect, useState } from "react"
import type { TableOfContentsItem } from "@/lib/data/types"

interface BlogTocProps {
  headings: TableOfContentsItem[]
}

export function BlogToc({ headings }: BlogTocProps) {
  const [activeId, setActiveId] = useState<string>("")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: "-80px 0px -70% 0px" }
    )

    headings.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <nav className="sticky top-24 bg-card/40 border border-border/40 p-4 backdrop-blur-sm">
      <h4
        className="text-sm font-bold text-foreground mb-3"
        style={{ fontFamily: "var(--font-display)" }}
      >
        目录
      </h4>
      <ul className="space-y-1.5">
        {headings.map(({ id, text, level }) => (
          <li key={id} style={{ paddingLeft: level === 3 ? "1rem" : 0 }}>
            <a
              href={`#${id}`}
              className={`block text-xs leading-relaxed transition-colors ${
                activeId === id
                  ? "text-primary border-l-2 border-primary pl-2"
                  : "text-muted-foreground hover:text-foreground pl-2 border-l-2 border-transparent"
              }`}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
