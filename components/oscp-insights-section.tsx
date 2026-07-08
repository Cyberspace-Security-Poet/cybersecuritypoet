"use client"

import { CloudDivider } from "./cloud-pattern"
import { CheckCircle, AlertCircle, Lightbulb, Scroll } from "lucide-react"
import { insights, progressSteps } from "@/lib/data"
import { getIcon } from "@/lib/icons"

export function OSCPInsightsSection() {
  return (
    <section id="oscp" className="relative py-24 overflow-hidden">
      {/* 背景 */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题区域 - 古风诗句引入 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-primary" />
            <Scroll className="w-5 h-5 text-primary" />
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-primary" />
          </div>

          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            OSCP 备考心得
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            「路漫漫其修远兮，吾将上下而求索」
          </p>

          {/* 备考状态卡片 */}
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-card/60 border border-primary/30">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-mono text-sm text-foreground">备考进行中</span>
            <span className="text-muted-foreground">|</span>
            <span className="font-mono text-sm text-muted-foreground">预计 2024 Q2 考试</span>
          </div>
        </div>

        {/* 进度时间线 */}
        <div className="mb-16">
          <h3 className="text-lg font-semibold text-foreground mb-6 text-center" style={{ fontFamily: 'var(--font-display)' }}>
            备考进度
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {progressSteps.map((step, index) => (
              <div
                key={step.label}
                className={`relative flex items-center gap-3 px-4 py-3 border ${
                  step.status === "done"
                    ? "border-green-500/50 bg-green-500/5"
                    : step.status === "current"
                    ? "border-primary bg-primary/5"
                    : "border-border/50 bg-secondary/20"
                }`}
              >
                {step.status === "done" ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : step.status === "current" ? (
                  <AlertCircle className="w-5 h-5 text-primary animate-pulse" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-border" />
                )}
                <div>
                  <p className={`text-sm font-medium ${
                    step.status === "current" ? "text-primary" : "text-foreground"
                  }`}>
                    {step.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
                {/* 连接线 */}
                {index < progressSteps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 w-4 h-px bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 心得卡片 */}
        <div className="grid gap-6 md:grid-cols-2">
          {insights.map((insight) => {
            const InsightIcon = getIcon(insight.iconName)
            return (
              <article
                key={insight.id}
                className="group relative bg-card/60 border border-border/60 backdrop-blur-sm hover:border-primary/50 transition-all duration-300"
              >
                {/* 顶部装饰 */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="p-6">
                  {/* 头部 */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-primary/10 border border-primary/30">
                      <InsightIcon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <span className="text-xs font-mono text-primary mb-1 block">{insight.category}</span>
                      <h3
                        className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {insight.title}
                      </h3>
                    </div>
                  </div>

                  {/* 内容 */}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {insight.content}
                  </p>

                  {/* 要点 */}
                  <div className="space-y-2 mb-4">
                    {insight.tips.map((tip, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <Lightbulb className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                        <span className="text-xs text-muted-foreground">{tip}</span>
                      </div>
                    ))}
                  </div>

                  {/* 日期 */}
                  <div className="pt-4 border-t border-border/30">
                    <span className="text-xs text-muted-foreground font-mono">{insight.date}</span>
                  </div>
                </div>

                {/* 角落装饰 */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity" />
              </article>
            )
          })}
        </div>

        {/* 底部励志语 */}
        <div className="mt-16 text-center">
          <div className="inline-block p-6 bg-card/40 border border-border/40 relative">
            {/* 云纹装饰 */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 opacity-30">
              <svg viewBox="0 0 120 30" fill="none" className="w-full h-full text-primary">
                <path d="M10 15 Q25 5 40 15 Q55 5 70 15 Q85 5 100 15 Q107 10 110 15" stroke="currentColor" strokeWidth="1" fill="none" />
              </svg>
            </div>

            <p
              className="text-xl text-foreground mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              「宝剑锋从磨砺出，梅花香自苦寒来」
            </p>
            <p className="text-sm text-muted-foreground font-mono">
              Try Harder. Never Give Up.
            </p>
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
