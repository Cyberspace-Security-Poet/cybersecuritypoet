// Shared TypeScript interfaces for all data

export interface NavItem {
  name: string
  href: string
}

export interface SocialLink {
  iconName: string
  label: string
  href: string
  color?: string
}

export interface HTBMachine {
  id: number
  name: string
  difficulty: "easy" | "medium" | "hard" | "insane"
  os: "linux" | "windows"
  tags: string[]
  date: string
  summary: string
}

export type HTBDifficulty = "all" | "easy" | "medium" | "hard" | "insane"

export interface VulnlabEntry {
  id: number
  name: string
  type: "machine" | "chain" | "ad"
  difficulty: "easy" | "medium" | "hard"
  tags: string[]
  date: string
  summary: string
  chainLength?: number
}

export type LabType = "all" | "machine" | "chain" | "ad"

export interface InsightCard {
  id: number
  title: string
  category: string
  iconName: string
  content: string
  tips: string[]
  date: string
}

export interface ProgressStep {
  label: string
  status: "done" | "current" | "pending"
  description: string
}

export interface Skill {
  name: string
  level: number
}

export interface Certification {
  name: string
  status: string
  color: string
}

export interface HTBStat {
  iconName: string
  label: string
  value: string
  color: string
}

// Blog types
export interface BlogPost {
  slug: string
  title: string
  date: string
  category: string
  tags: string[]
  excerpt: string
  published: boolean
  readingTime: string
  content: string
}

export type BlogPostMeta = Omit<BlogPost, 'content'>

export interface TableOfContentsItem {
  id: string
  text: string
  level: number
}
