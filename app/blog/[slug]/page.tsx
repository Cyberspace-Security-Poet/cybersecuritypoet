import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { MDXRemote } from "next-mdx-remote/rsc"
import rehypeSlug from "rehype-slug"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypePrettyCode from "rehype-pretty-code"
import { Calendar, Clock, Tag } from "lucide-react"
import { getAllPosts, getPostBySlug, getAdjacentPosts, extractHeadings } from "@/lib/mdx"
import { mdxComponents } from "@/components/blog/mdx-components"
import { BlogToc } from "@/components/blog/blog-toc"
import { BlogNav } from "@/components/blog/blog-nav"
import Link from "next/link"

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: "文章未找到" }

  return {
    title: `${post.title} | 网安诗人`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [post, adjacent] = await Promise.all([
    getPostBySlug(slug),
    getAdjacentPosts(slug),
  ])

  if (!post || !post.published) notFound()

  const headings = extractHeadings(post.content)

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm font-mono text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          &larr; 返回文章列表
        </Link>

        {/* Article header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-primary border border-primary/30 px-2 py-0.5">
              {post.category}
            </span>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              {post.date}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              {post.readingTime}
            </div>
          </div>

          <h1
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {post.title}
          </h1>

          <div className="flex items-center gap-2 flex-wrap">
            <Tag className="w-3.5 h-3.5 text-muted-foreground" />
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${tag}`}
                className="text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        </header>

        {/* Two-column layout */}
        <div className="lg:grid lg:grid-cols-[1fr_220px] lg:gap-8">
          {/* Article */}
          <article className="prose-custom min-w-0">
            <MDXRemote
              source={post.content}
              components={mdxComponents}
              options={{
                mdxOptions: {
                  rehypePlugins: [
                    rehypeSlug,
                    [rehypeAutolinkHeadings, { behavior: "wrap" }],
                    [rehypePrettyCode, { theme: "one-dark-pro", keepBackground: false }],
                  ],
                },
              }}
            />
            <BlogNav prev={adjacent.prev} next={adjacent.next} />
          </article>

          {/* Sidebar TOC */}
          <aside className="hidden lg:block">
            <BlogToc headings={headings} />
          </aside>
        </div>
      </div>
    </section>
  )
}
