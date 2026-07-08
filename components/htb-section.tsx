"use client"

import { useState } from "react"
import { CloudDivider } from "./cloud-pattern"
import { ExternalLink, Terminal, Server } from "lucide-react"
import { htbMachines, difficultyColors, difficultyLabels, htbStats } from "@/lib/data"
import type { HTBDifficulty } from "@/lib/data"
import { getIcon } from "@/lib/icons"

export function HTBSection() {
  const [filter, setFilter] = useState<HTBDifficulty>("all")

  const filteredMachines = filter === "all"
    ? htbMachines
    : htbMachines.filter(m => m.difficulty === filter)

  return (
    <section id="htb" className="relative py-24 overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题区域 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-green-500" />
            <span className="text-green-400 font-mono text-sm tracking-wider">HACK THE BOX</span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-green-500" />
          </div>

          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            靶场攻略笔记
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto" style={{ fontFamily: 'var(--font-display)' }}>
            「千里之行，始于足下」—— 每一台靶机都是一次修行
          </p>
        </div>

        {/* 难度筛选 */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {(["all", "easy", "medium", "hard", "insane"] as HTBDifficulty[]).map((diff) => (
            <button
              key={diff}
              onClick={() => setFilter(diff)}
              className={`px-4 py-2 text-sm font-mono border transition-all ${
                filter === diff
                  ? diff === "all"
                    ? "border-primary text-primary bg-primary/10"
                    : difficultyColors[diff]
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              {diff === "all" ? "全部" : difficultyLabels[diff]}
            </button>
          ))}
        </div>

        {/* 靶机卡片网格 */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMachines.map((machine) => (
            <article
              key={machine.id}
              className="group relative bg-card/60 border border-border/60 backdrop-blur-sm hover:border-green-500/50 transition-all duration-300"
            >
              {/* 顶部装饰边框 */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* 卡片头部 */}
              <div className="flex items-center justify-between p-4 border-b border-border/40">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/10 border border-green-500/30">
                    {machine.os === "linux" ? (
                      <Terminal className="w-4 h-4 text-green-400" />
                    ) : (
                      <Server className="w-4 h-4 text-blue-400" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-mono font-semibold text-foreground group-hover:text-green-400 transition-colors">
                      {machine.name}
                    </h3>
                    <span className="text-xs text-muted-foreground">{machine.os.toUpperCase()}</span>
                  </div>
                </div>
                <span className={`px-2 py-0.5 text-xs font-mono border ${difficultyColors[machine.difficulty]}`}>
                  {difficultyLabels[machine.difficulty]}
                </span>
              </div>

              {/* 卡片内容 */}
              <div className="p-4 space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {machine.summary}
                </p>

                {/* 标签 */}
                <div className="flex flex-wrap gap-2">
                  {machine.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs font-mono text-muted-foreground bg-secondary/50 border border-border/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* 底部信息 */}
                <div className="flex items-center justify-between pt-2 border-t border-border/30">
                  <span className="text-xs text-muted-foreground font-mono">{machine.date}</span>
                  <button className="flex items-center gap-1 text-xs text-green-400 hover:text-green-300 transition-colors">
                    阅读详情
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* 角落装饰 */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-green-500/30 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-green-500/30 opacity-0 group-hover:opacity-100 transition-opacity" />
            </article>
          ))}
        </div>

        {/* 统计信息 */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {htbStats.map((stat) => {
            const Icon = getIcon(stat.iconName)
            return (
              <div key={stat.label} className="text-center p-4 bg-card/40 border border-border/40">
                <Icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
                <p className="text-2xl font-bold text-foreground font-mono">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* 云纹分隔 */}
      <div className="absolute bottom-0 left-0 right-0">
        <CloudDivider />
      </div>
    </section>
  )
}
