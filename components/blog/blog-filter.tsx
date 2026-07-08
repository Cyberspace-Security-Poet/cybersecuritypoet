"use client"

import { useRouter, useSearchParams } from "next/navigation"

interface BlogFilterProps {
  categories: string[]
  tags: string[]
}

export function BlogFilter({ categories, tags }: BlogFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const activeCategory = searchParams.get("category") ?? "all"
  const activeTag = searchParams.get("tag") ?? ""

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value === "all" || value === "") {
      params.delete(key)
    } else {
      params.set(key, value)
    }
    const query = params.toString()
    router.push(query ? `/blog?${query}` : "/blog")
  }

  return (
    <div className="mb-12 space-y-4">
      {/* Category filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        <FilterButton
          active={activeCategory === "all"}
          onClick={() => updateFilter("category", "all")}
        >
          全部
        </FilterButton>
        {categories.map((cat) => (
          <FilterButton
            key={cat}
            active={activeCategory === cat}
            onClick={() => updateFilter("category", cat)}
          >
            {cat}
          </FilterButton>
        ))}
      </div>

      {/* Tag filter */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 justify-center">
          {activeTag && (
            <button
              onClick={() => updateFilter("tag", "")}
              className="px-2 py-0.5 text-xs font-mono text-primary border border-primary/50 bg-primary/10 hover:bg-primary/20 transition-colors"
            >
              {activeTag} ×
            </button>
          )}
          {tags.filter((t) => t !== activeTag).map((tag) => (
            <button
              key={tag}
              onClick={() => updateFilter("tag", tag)}
              className="px-2 py-0.5 text-xs font-mono text-muted-foreground border border-border/60 hover:border-primary/50 hover:text-primary transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function FilterButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-mono border transition-all ${
        active
          ? "border-primary text-primary bg-primary/10"
          : "border-border/60 text-muted-foreground hover:border-primary/50 hover:text-foreground"
      }`}
    >
      {children}
    </button>
  )
}
