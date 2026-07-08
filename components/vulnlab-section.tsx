"use client"

import { useState } from "react"
import { CloudDivider } from "./cloud-pattern"
import { ExternalLink, Network, Users, Cpu, Database } from "lucide-react"
import { vulnlabEntries, typeColors, typeLabels, typeIconNames, difficultyDots } from "@/lib/data"
import type { LabType } from "@/lib/data"
import { getIcon } from "@/lib/icons"

const typeIconComponents: Record<string, React.ElementType> = {
  machine: Cpu,
  chain: Network,
  ad: Users
}

export function VulnlabSection() {
  const [filter, setFilter] = useState<LabType>("all")

  const filteredEntries = filter === "all"
    ? vulnlabEntries
    : vulnlabEntries.filter(e => e.type === filter)

  return (
    <section id="vulnlab" className="relative py-24 overflow-hidden bg-secondary/20">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-cyan-500 rounded-full blur-3xl" />
      </div>

      {/* 云纹背景装饰 */}
      <div className="absolute top-12 left-0 w-full h-24 opacity-10">
        <svg viewBox="0 0 1200 80" fill="none" className="w-full h-full text-primary" preserveAspectRatio="none">
          <path d="M0 40 Q100 20 200 40 Q300 60 400 40 Q500 20 600 40 Q700 60 800 40 Q900 20 1000 40 Q1100 60 1200 40" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题区域 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-purple-500" />
            <span className="text-purple-400 font-mono text-sm tracking-wider">VULNLAB</span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-purple-500" />
          </div>

          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            企业级靶场实战
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto" style={{ fontFamily: 'var(--font-display)' }}>
            「纸上得来终觉浅，绝知此事要躬行」—— 在真实环境中磨砺技艺
          </p>
        </div>

        {/* 类型筛选 */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(["all", "machine", "chain", "ad"] as LabType[]).map((type) => {
            const Icon = type === "all" ? Database : typeIconComponents[type]
            return (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-mono border transition-all ${
                  filter === type
                    ? type === "all"
                      ? "border-primary text-primary bg-primary/10"
                      : typeColors[type]
                    : "border-border text-muted-foreground hover:border-primary/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {type === "all" ? "全部" : typeLabels[type]}
              </button>
            )
          })}
        </div>

        {/* 靶场卡片 */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredEntries.map((entry) => {
            const TypeIcon = typeIconComponents[entry.type]
            return (
              <article
                key={entry.id}
                className="group relative bg-card/60 border border-border/60 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300"
              >
                {/* 顶部装饰 */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="p-6">
                  {/* 头部 */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 border ${typeColors[entry.type]}`}>
                        <TypeIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-mono font-semibold text-lg text-foreground group-hover:text-purple-400 transition-colors">
                          {entry.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`px-2 py-0.5 text-xs font-mono border ${typeColors[entry.type]}`}>
                            {typeLabels[entry.type]}
                          </span>
                          {entry.chainLength && (
                            <span className="text-xs text-muted-foreground font-mono">
                              {entry.chainLength} 台机器
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* 难度指示 */}
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            i < difficultyDots[entry.difficulty]
                              ? "bg-primary"
                              : "bg-border"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* 摘要 */}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {entry.summary}
                  </p>

                  {/* 标签 */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs font-mono text-muted-foreground bg-secondary/50 border border-border/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* 底部 */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/30">
                    <span className="text-xs text-muted-foreground font-mono">{entry.date}</span>
                    <button className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 transition-colors">
                      阅读笔记
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* 角落装饰 */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-purple-500/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-purple-500/30 opacity-0 group-hover:opacity-100 transition-opacity" />
              </article>
            )
          })}
        </div>

        {/* Vulnlab 特色说明 */}
        <div className="mt-16 p-6 bg-card/40 border border-border/40 relative">
          <div className="absolute -top-3 left-6 px-3 py-1 bg-background border border-border text-xs font-mono text-primary">
            WHY VULNLAB
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-2">
            <div className="text-center">
              <Network className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <h4 className="font-semibold text-foreground mb-1">真实企业环境</h4>
              <p className="text-xs text-muted-foreground">模拟真实企业网络架构，包含多域、多层网络</p>
            </div>
            <div className="text-center">
              <Users className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
              <h4 className="font-semibold text-foreground mb-1">Active Directory</h4>
              <p className="text-xs text-muted-foreground">专注AD攻防，覆盖ADCS、Kerberos、ACL等</p>
            </div>
            <div className="text-center">
              <Cpu className="w-8 h-8 text-orange-400 mx-auto mb-2" />
              <h4 className="font-semibold text-foreground mb-1">攻击链实战</h4>
              <p className="text-xs text-muted-foreground">多机器攻击链，训练横向移动与持久化</p>
            </div>
          </div>
        </div>
      </div>

      {/* 云纹分隔 */}
      <div className="absolute bottom-0 left-0 right-0">
        <CloudDivider />
      </div>
    </section>
  )
}
