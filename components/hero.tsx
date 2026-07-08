"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { CloudDivider, OctagonGeometricPattern, MountainPattern } from "./cloud-pattern"
import { ChevronDown } from "lucide-react"
import { poetryLines, heroTags } from "@/lib/data"

export function Hero() {
  const [currentLine, setCurrentLine] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    const line = poetryLines[currentLine]

    if (isTyping) {
      if (displayText.length < line.length) {
        const timeout = setTimeout(() => {
          setDisplayText(line.slice(0, displayText.length + 1))
        }, 100)
        return () => clearTimeout(timeout)
      } else {
        const timeout = setTimeout(() => {
          setIsTyping(false)
        }, 2000)
        return () => clearTimeout(timeout)
      }
    } else {
      if (displayText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1))
        }, 50)
        return () => clearTimeout(timeout)
      } else {
        setCurrentLine((prev) => (prev + 1) % poetryLines.length)
        setIsTyping(true)
      }
    }
  }, [displayText, isTyping, currentLine])

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* 背景图片占位 - 用户可以替换为迎春花+红墙+琉璃瓦 */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: 'url(/images/background.jpg)',
        }}
      />

      {/* 渐变遮罩 */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />

      {/* 上边框山岳纹装饰 */}
      <div className="absolute top-9 left-0 right-0 pointer-events-none z-0 flex justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="-900 0 1800 240" width="100%" height="100%" className="w-full max-w-2xl opacity-40">
          <defs>
            {/* 主麦秆渐变色：从中心发源处的暗金，平滑提亮至末端的明黄色 */}
            <linearGradient id="wheatLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6E551B" opacity="0.6"/>
              <stop offset="0%" stopColor="#C5961B" opacity="0.9"/>
              <stop offset="0%" stopColor="#F2B807" />
            </linearGradient>

            {/* 辅助线专属渐变：中心暗，两端亮。完美匹配主麦秆在画面的亮度分布 */}
            <linearGradient id="auxGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F2B807" />
              <stop offset="0%" stopColor="#C5961B" opacity="0.9"/>
              <stop offset="0%" stopColor="#6E551B" opacity="0.6"/>
              <stop offset="0%" stopColor="#C5961B" opacity="0.9"/>
              <stop offset="0%" stopColor="#F2B807" />
            </linearGradient>

            {/* ================= 麦穗组件分离优化 ================= */}
            {/* 1. 无麦芒的纯麦粒对 (用于麦穗根部，减少画面杂乱感) */}
            <g id="grain-pair-base">
              <path d="M 0,0 C 16,-22 32,-15 40,-3 C 28,3 16,5 0,0" fill="#F2B807" stroke="#A87510" strokeWidth="0.9"/>
              <path d="M 0,0 C 16,22 32,15 40,3 C 28,-3 16,-5 0,0" fill="#F2B807" stroke="#A87510" strokeWidth="0.9"/>
            </g>

            {/* 2. 仅带有单侧(上方)麦芒的麦粒对 (用于麦穗中前部) */}
            <g id="grain-pair-awn">
              <use href="#grain-pair-base" />
              {/* 优雅的麦芒：轻盈细线，柔和透明 */}
              <path d="M 40,-3 Q 65,-18 95,-15" fill="none" stroke="#F2B807" strokeWidth="2" opacity="0.6" strokeLinecap="round"/>
            </g>

            {/* 3. 顶端麦粒 */}
            <g id="grain-tip">
              <path d="M 0,0 C 16,-16 28,-8 38,0 C 28,8 16,16 0,0" fill="#F2B807" stroke="#A87510" strokeWidth="0.9"/>
              <path d="M 38,0 Q 80,5 125,15" fill="none" stroke="#F2B807" strokeWidth="0.8" opacity="0.7"/>
            </g>

            {/* 4. 组装完整麦穗头 */}
            <g id="wheat-head">
              <path d="M 0,0 Q 55,8 110,25" fill="none" stroke="#F2B807" strokeWidth="2.5" strokeLinecap="round"/>
              {/* 根部两对不加麦芒，极其清爽 */}
              <use href="#grain-pair-base" transform="translate(12, 1) rotate(4)" />
              <use href="#grain-pair-base" transform="translate(30, 3) rotate(8)" />
              {/* 后续麦粒加入单向麦芒 */}
              <use href="#grain-pair-awn"  transform="translate(48, 6) rotate(12)" />
              <use href="#grain-pair-awn"  transform="translate(66, 10) rotate(16)" />
              <use href="#grain-pair-awn"  transform="translate(84, 15) rotate(20)" />
              <use href="#grain-pair-awn"  transform="translate(100, 20) rotate(23)" />
              <use href="#grain-tip"       transform="translate(110, 25) rotate(26)" />
            </g>

            {/* ================= 核心重构：仅包含单侧3根主麦秆 ================= */}
            <g id="half-pattern">
              {/* 主线 1 (最长，托底) */}
              <path d="M -240,260 Q 370,10 750,130" fill="none" stroke="url(#wheatLineGrad)" strokeWidth="4.5" />
              <use href="#wheat-head" transform="translate(750, 130) rotate(12)" />

              {/* 主线 2 (中层，紧紧贴合上一层) */}
              <path d="M -224,260 Q 385,25 748,138" fill="none" stroke="url(#wheatLineGrad)" strokeWidth="4.5" />
              <use href="#wheat-head" transform="translate(748, 138) rotate(15)" />

              {/* 主线 3 (表层，紧密包裹) */}
              <path d="M -208,260 Q 400,40 747,146" fill="none" stroke="url(#wheatLineGrad)" strokeWidth="4.5" />
              <use href="#wheat-head" transform="translate(747, 146) rotate(18)" />
            </g>
          </defs>

          {/* ================= 渲染：独立的 3 条全局辅助线 ================= */}
          {/* 最外侧弧线 (最高且跨度最大) */}
          <path d="M -676,260 Q 0,-180 676,260" fill="none" stroke="url(#auxGrad)" strokeWidth="4.5" />

          {/* 中间弧线 */}
          <path d="M -568,260 Q 0,-120 568,260" fill="none" stroke="url(#auxGrad)" strokeWidth="4.5" />

          {/* 最内侧弧线 (最平缓) */}
          <path d="M -496,260 Q 0,-30 496,260" fill="none" stroke="url(#auxGrad)" strokeWidth="4.5" />

          {/* ================= 渲染：左右主麦穗 (共6根) ================= */}
          {/* 渲染右半部3根 */}
          <use href="#half-pattern" />

          {/* 渲染左半部3根 (镜像翻转) */}
          <use href="#half-pattern" transform="scale(-1, 1)" />
        </svg>
      </div>

      {/* 左上角八边形几何纹样装饰 */}
      <div className="absolute -top-12 -left-12 pointer-events-none z-0">
        <OctagonGeometricPattern position="top-left" />
      </div>

      {/* 右上角八边形几何纹样装饰 */}
      <div className="absolute -top-12 -right-12 pointer-events-none z-0">
        <OctagonGeometricPattern position="top-right" />
      </div>

      {/* 装饰性网格 - 科技感 */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />


      {/* 主内容 */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24">
        {/* 印章 */}
        <div className="inline-flex flex-col items-center mb-8 mt-8">
          <Image
            src="/seal.png"
            alt="网安诗人印章"
            width={152}
            height={168}
            className="w-38 h-42"
            priority
          />
        </div>

        {/* 主标题 */}
        <h1 className="mb-4 mt-12">
          <span
            className="block text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground tracking-wider mb-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            网安诗人
          </span>
          <span className="block text-lg sm:text-xl font-mono text-green-500 tracking-[0.3em]">
            CYBERSEC POET
          </span>
        </h1>

        {/* 动态诗句 */}
        <div className="h-16 flex items-center justify-center mb-8">
          <p
            className="text-xl sm:text-2xl text-muted-foreground"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {displayText}
            <span className="animate-pulse text-primary">|</span>
          </p>
        </div>

        {/* 标签 */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {heroTags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 text-sm border border-border/60 text-muted-foreground bg-secondary/30 hover:border-primary/50 hover:text-foreground transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 终端风格介绍 */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-card/80 border border-border/60 backdrop-blur-sm">
            {/* 终端顶栏 */}
            <div className="flex items-center gap-2 px-4 py-2 border-b border-border/60 bg-secondary/30">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-primary/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-accent/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/40" />
              </div>
              <span className="text-xs font-mono text-muted-foreground ml-2">~/cybersec-poet</span>
            </div>
            {/* 终端内容 */}
            <div className="p-4 font-mono text-sm text-left space-y-2">
              <p>
                <span className="text-primary">poet@security</span>
                <span className="text-muted-foreground">:</span>
                <span className="text-accent">~</span>
                <span className="text-muted-foreground">$ </span>
                <span className="text-foreground">whoami</span>
              </p>
              <p className="text-muted-foreground pl-4">
                {">"} 网络安全从业者 | OSCP备考中 | 红队爱好者
              </p>
              <p>
                <span className="text-primary">poet@security</span>
                <span className="text-muted-foreground">:</span>
                <span className="text-accent">~</span>
                <span className="text-muted-foreground">$ </span>
                <span className="text-foreground">cat mission.txt</span>
              </p>
              <p className="text-muted-foreground pl-4">
                {">"} 以诗意记录攻防，以技术守护安全
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 云纹分隔线 */}
      <div className="absolute bottom-16 left-0 right-0">
        <CloudDivider />
      </div>

      {/* 向下滚动提示 */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
        <span className="text-xs">向下探索</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  )
}
