import type { NavItem, SocialLink } from "./types"

export const navItems: NavItem[] = [
  { name: "首页", href: "#home" },
  { name: "Hack The Box", href: "#htb" },
  { name: "Vulnlab", href: "#vulnlab" },
  { name: "OSCP心得", href: "#oscp" },
  { name: "博客", href: "/blog" },
  { name: "关于我", href: "#about" },
]

export const socialLinks: SocialLink[] = [
  { iconName: "Github", href: "https://github.com", label: "GitHub", color: "hover:text-foreground" },
  { iconName: "Twitter", href: "https://twitter.com", label: "Twitter", color: "hover:text-blue-400" },
  { iconName: "Mail", href: "mailto:contact@example.com", label: "Email", color: "hover:text-primary" },
]
