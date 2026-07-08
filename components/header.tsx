"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Terminal, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { navItems } from "@/lib/data"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      {/* 顶部装饰线 - 渐变绿色 */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-green-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 border border-green-500/60 flex items-center justify-center bg-green-500/10 group-hover:bg-green-500/20 transition-colors">
                <Shield className="w-5 h-5 text-green-400" />
              </div>
              {/* 角落装饰 */}
              <div className="absolute -top-0.5 -left-0.5 w-2 h-2 border-t border-l border-green-500/60" />
              <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 border-b border-r border-green-500/60" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-medium text-foreground tracking-wider" style={{ fontFamily: 'var(--font-display)' }}>
                网安诗人
              </span>
              <span className="text-[10px] text-muted-foreground font-mono tracking-widest">
                CYBERSEC POET
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
              >
                <span className="relative z-10">{item.name}</span>
                {/* 悬停时的下划线装饰 */}
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-px bg-green-400 group-hover:w-3/4 transition-all duration-300" />
                {/* 分隔符 - 古风点缀 */}
                {index < navItems.length - 1 && (
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-3 bg-border/50" />
                )}
              </Link>
            ))}
          </nav>

          {/* Terminal 图标 & 移动端菜单按钮 */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-secondary/50 border border-border/50 font-mono text-xs text-muted-foreground">
              <Terminal className="w-3 h-3 text-green-400" />
              <span className="text-green-400">$</span>
              <span className="text-green-400">./exploit</span>
              <span className="animate-pulse text-green-400">_</span>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-md">
          <nav className="flex flex-col py-4 px-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="py-3 px-4 text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-colors border-l-2 border-transparent hover:border-green-500"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
