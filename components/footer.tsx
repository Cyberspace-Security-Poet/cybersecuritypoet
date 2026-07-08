"use client"

import Link from "next/link"
import { Shield, Terminal } from "lucide-react"
import { navItems, socialLinks } from "@/lib/data"
import { getIcon } from "@/lib/icons"

export function Footer() {
  return (
    <footer className="relative bg-card/50 border-t border-border/50">
      {/* 顶部云纹装饰 */}
      <div className="absolute top-0 left-0 right-0 h-16 opacity-10 overflow-hidden">
        <svg viewBox="0 0 1200 60" fill="none" className="w-full h-full text-primary" preserveAspectRatio="none">
          <path d="M0 30 Q100 10 200 30 Q300 50 400 30 Q500 10 600 30 Q700 50 800 30 Q900 10 1000 30 Q1100 50 1200 30" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Logo & 简介 */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 border border-primary/60 flex items-center justify-center bg-primary/10">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div className="absolute -top-0.5 -left-0.5 w-2 h-2 border-t border-l border-primary/60" />
                <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 border-b border-r border-primary/60" />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-lg font-medium text-foreground"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  网安诗人
                </span>
                <span className="text-[10px] text-muted-foreground font-mono tracking-widest">
                  CYBERSEC POET
                </span>
              </div>
            </Link>

            <p className="text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-display)' }}>
              以诗心探网络，以技艺御安全。<br />
              记录攻防之路，分享安全之道。
            </p>

            {/* 终端风格装饰 */}
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <Terminal className="w-3 h-3 text-primary" />
              <span className="text-primary">$</span>
              <span>echo &quot;Stay Secure&quot;</span>
            </div>
          </div>

          {/* 导航链接 */}
          <div>
            <h4
              className="text-sm font-semibold text-foreground mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              导航
            </h4>
            <nav className="grid grid-cols-2 gap-2">
              {navItems.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors py-1"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* 社交链接 & 联系 */}
          <div>
            <h4
              className="text-sm font-semibold text-foreground mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              联系
            </h4>
            <div className="flex gap-3 mb-4">
              {socialLinks.map((link) => {
                const Icon = getIcon(link.iconName)
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                    aria-label={link.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>

            <p className="text-xs text-muted-foreground">
              欢迎交流安全技术<br />
              共同进步，共同成长
            </p>
          </div>
        </div>

        {/* 底部分隔线 */}
        <div className="mt-12 pt-6 border-t border-border/30">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground text-center sm:text-left">
              <span style={{ fontFamily: 'var(--font-display)' }}>网安诗人</span>
              {" "}&copy; {new Date().getFullYear()} All rights reserved.
            </p>

            {/* 古风诗句 */}
            <p
              className="text-xs text-muted-foreground/60 italic"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              「道阻且长，行则将至」
            </p>
          </div>
        </div>
      </div>

      {/* 底部装饰线 */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </footer>
  )
}
