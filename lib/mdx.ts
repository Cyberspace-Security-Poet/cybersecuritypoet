import fs from "fs"
import path from "path"
import matter from "gray-matter"
import readingTime from "reading-time"
import type { BlogPost, BlogPostMeta, TableOfContentsItem } from "@/lib/data/types"

const CONTENT_DIR = path.join(process.cwd(), "content", "blog")

function getMdxFiles(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return []
  return fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".mdx"))
}

function parsePost(slug: string, includeContent: true): BlogPost | null
function parsePost(slug: string, includeContent: false): BlogPostMeta | null
function parsePost(slug: string, includeContent: boolean): BlogPost | BlogPostMeta | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, "utf-8")
  const { data, content } = matter(raw)
  const rt = readingTime(content)

  const meta: BlogPostMeta = {
    slug,
    title: data.title ?? "",
    date: data.date ?? "",
    category: data.category ?? "",
    tags: data.tags ?? [],
    excerpt: data.excerpt ?? "",
    published: data.published ?? false,
    readingTime: rt.text,
  }

  if (includeContent) {
    return { ...meta, content } as BlogPost
  }
  return meta
}

export async function getAllPosts(): Promise<BlogPostMeta[]> {
  const files = getMdxFiles()
  const posts = files
    .map((f) => parsePost(f.replace(/\.mdx$/, ""), false))
    .filter((p): p is BlogPostMeta => p !== null && p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  return posts
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  return parsePost(slug, true)
}

export async function getAdjacentPosts(slug: string): Promise<{ prev: BlogPostMeta | null; next: BlogPostMeta | null }> {
  const posts = await getAllPosts()
  const index = posts.findIndex((p) => p.slug === slug)
  if (index === -1) return { prev: null, next: null }
  return {
    prev: index < posts.length - 1 ? posts[index + 1] : null,
    next: index > 0 ? posts[index - 1] : null,
  }
}

export async function getAllCategories(): Promise<string[]> {
  const posts = await getAllPosts()
  return [...new Set(posts.map((p) => p.category))]
}

export async function getAllTags(): Promise<string[]> {
  const posts = await getAllPosts()
  return [...new Set(posts.flatMap((p) => p.tags))]
}

export function extractHeadings(content: string): TableOfContentsItem[] {
  const headings: TableOfContentsItem[] = []
  const regex = /^(#{2,3})\s+(.+)$/gm
  let match

  while ((match = regex.exec(content)) !== null) {
    const level = match[1].length
    const text = match[2].trim()
    const id = text
      .toLowerCase()
      .replace(/[^\w\u4e00-\u9fff\s-]/g, "")
      .replace(/\s+/g, "-")

    headings.push({ id, text, level })
  }

  return headings
}
