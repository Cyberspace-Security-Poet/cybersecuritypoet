"use client"

import { BookOpen, Shield, Terminal, Award, Heart } from "lucide-react"
import { skills, certifications, socialLinks } from "@/lib/data"
import { getIcon } from "@/lib/icons"

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 overflow-hidden bg-secondary/20">
      {/* 背景云纹 */}
      <div className="absolute top-0 left-0 w-full h-32 opacity-10">
        <svg viewBox="0 0 1200 100" fill="none" className="w-full h-full text-primary" preserveAspectRatio="none">
          <path d="M0 50 Q150 20 300 50 Q450 80 600 50 Q750 20 900 50 Q1050 80 1200 50" stroke="currentColor" strokeWidth="1" fill="none" />
          <path d="M0 70 Q150 40 300 70 Q450 100 600 70 Q750 40 900 70 Q1050 100 1200 70" stroke="currentColor" strokeWidth="0.5" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-primary" />
            <Heart className="w-5 h-5 text-primary" />
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-primary" />
          </div>

          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            关于我
          </h2>

          <p className="text-muted-foreground" style={{ fontFamily: 'var(--font-display)' }}>
            「观千剑而后识器，操千曲而后晓声」
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* 个人介绍卡片 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 主卡片 */}
            <div className="bg-card/60 border border-border/60 backdrop-blur-sm p-6 relative">
              {/* 角落装饰 */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/50" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/50" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/50" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/50" />

              <div className="flex flex-col sm:flex-row items-start gap-6">
                {/* 头像区域 - 印章风格 */}
                <div className="relative shrink-0 mx-auto sm:mx-0">
                  <div className="w-24 h-24 border-2 border-primary/60 bg-primary/5 flex items-center justify-center">
                    <span
                      className="text-2xl text-primary"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      诗人
                    </span>
                  </div>
                  <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-primary" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-primary" />
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-primary" />
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-primary" />
                </div>

                {/* 介绍文字 */}
                <div className="flex-1 space-y-4 text-center sm:text-left">
                  <div>
                    <h3
                      className="text-xl font-bold text-foreground mb-1"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      网安诗人
                    </h3>
                    <p className="text-sm font-mono text-primary">Cybersecurity Researcher & Poet</p>
                  </div>

                  <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-display)' }}>
                    网络安全从业者，热爱渗透测试与红队攻防。相信安全是一门艺术，代码是另一种诗歌。
                    在攻防之间寻找平衡，于漏洞之中发现美学。用诗意的眼光看待技术，以严谨的态度对待安全。
                  </p>

                  <div className="pt-2">
                    <p className="text-sm text-muted-foreground italic" style={{ fontFamily: 'var(--font-display)' }}>
                      「愿以技术之笔，书写安全之诗」
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 技能条 */}
            <div className="bg-card/60 border border-border/60 backdrop-blur-sm p-6">
              <h4 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-6">
                <Terminal className="w-5 h-5 text-primary" />
                <span style={{ fontFamily: 'var(--font-display)' }}>技能图谱</span>
              </h4>

              <div className="grid sm:grid-cols-2 gap-4">
                {skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground">{skill.name}</span>
                      <span className="text-muted-foreground font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-secondary/50 border border-border/30 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary/80 to-primary transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 侧边栏 */}
          <div className="space-y-6">
            {/* 认证 */}
            <div className="bg-card/60 border border-border/60 backdrop-blur-sm p-6">
              <h4 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
                <Award className="w-5 h-5 text-primary" />
                <span style={{ fontFamily: 'var(--font-display)' }}>认证资质</span>
              </h4>

              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="flex items-center justify-between p-3 bg-secondary/30 border border-border/30"
                  >
                    <span className="font-mono font-semibold text-foreground">{cert.name}</span>
                    <span className={`text-xs font-mono ${cert.color}`}>{cert.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 社交链接 */}
            <div className="bg-card/60 border border-border/60 backdrop-blur-sm p-6">
              <h4 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
                <BookOpen className="w-5 h-5 text-primary" />
                <span style={{ fontFamily: 'var(--font-display)' }}>联系方式</span>
              </h4>

              <div className="space-y-2">
                {socialLinks.map((link) => {
                  const Icon = getIcon(link.iconName)
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 p-3 text-muted-foreground ${link.color} transition-colors bg-secondary/30 border border-border/30 hover:border-primary/30`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm">{link.label}</span>
                    </a>
                  )
                })}
              </div>
            </div>

            {/* 座右铭 */}
            <div className="bg-primary/5 border border-primary/30 p-6 text-center relative">
              {/* 云纹装饰 */}
              <div className="absolute top-2 left-2 w-8 h-8 opacity-20">
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full text-primary">
                  <path d="M5 20 Q15 10 25 20 Q30 15 35 20" stroke="currentColor" strokeWidth="1" fill="none" />
                </svg>
              </div>
              <div className="absolute bottom-2 right-2 w-8 h-8 opacity-20 rotate-180">
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full text-primary">
                  <path d="M5 20 Q15 10 25 20 Q30 15 35 20" stroke="currentColor" strokeWidth="1" fill="none" />
                </svg>
              </div>

              <Shield className="w-8 h-8 text-primary mx-auto mb-3" />
              <p
                className="text-foreground mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                以攻为守，以守为攻
              </p>
              <p className="text-xs text-muted-foreground font-mono">
                Offense is the best defense
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
