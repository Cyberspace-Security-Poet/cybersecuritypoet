import { Suspense } from "react"
import type { Metadata } from "next"
import { getAllPosts, getAllCategories, getAllTags } from "@/lib/mdx"
import { BlogHeader } from "@/components/blog/blog-header"
import { BlogFilter } from "@/components/blog/blog-filter"
import { BlogCard } from "@/components/blog/blog-card"

export const metadata: Metadata = {
  title: "博客文章 | 网安诗人",
  description: "网络安全博客文章、HTB靶机攻略、渗透测试笔记与安全研究分享",
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; tag?: string }>
}) {
  const params = await searchParams
  const [allPosts, categories, tags] = await Promise.all([
    getAllPosts(),
    getAllCategories(),
    getAllTags(),
  ])

  let posts = allPosts
  if (params.category) {
    posts = posts.filter((p) => p.category === params.category)
  }
  if (params.tag) {
    posts = posts.filter((p) => p.tags.includes(params.tag!))
  }

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <BlogHeader postCount={allPosts.length} />

        <Suspense fallback={null}>
          <BlogFilter categories={categories} tags={tags} />
        </Suspense>

        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground" style={{ fontFamily: "var(--font-display)" }}>
              暂无相关文章
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
