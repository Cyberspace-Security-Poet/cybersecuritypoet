import { Scroll } from "lucide-react"

interface BlogHeaderProps {
  postCount: number
}

export function BlogHeader({ postCount }: BlogHeaderProps) {
  return (
    <div className="text-center mb-16">
      <div className="inline-flex items-center gap-3 mb-4">
        <div className="w-8 h-px bg-gradient-to-r from-transparent to-primary" />
        <Scroll className="w-5 h-5 text-primary" />
        <div className="w-8 h-px bg-gradient-to-l from-transparent to-primary" />
      </div>
      <h1
        className="text-4xl md:text-5xl font-bold text-foreground mb-4"
        style={{ fontFamily: "var(--font-display)" }}
      >
        博客文章
      </h1>
      <p
        className="text-muted-foreground max-w-lg mx-auto mb-2"
        style={{ fontFamily: "var(--font-display)" }}
      >
        纸上得来终觉浅，绝知此事要躬行
      </p>
      <p className="text-sm text-muted-foreground font-mono">
        共 {postCount} 篇文章
      </p>
    </div>
  )
}
