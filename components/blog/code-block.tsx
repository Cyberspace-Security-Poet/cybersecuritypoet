"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

interface CodeBlockProps {
  children: React.ReactNode
  className?: string
  title?: string
}

export function CodeBlock({ children, className, title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const language = className?.replace(/language-/, "") ?? ""

  const handleCopy = () => {
    const code = extractText(children)
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="my-6 bg-card/80 border border-border/60 backdrop-blur-sm overflow-hidden">
      {/* Terminal top bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border/60 bg-secondary/30">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-primary/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-accent/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/40" />
          </div>
          <span className="text-xs font-mono text-muted-foreground ml-2">
            {title || language || "terminal"}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "已复制" : "复制"}
        </button>
      </div>
      {/* Code content */}
      <div className="overflow-x-auto">
        {children}
      </div>
    </div>
  )
}

function extractText(node: React.ReactNode): string {
  if (typeof node === "string") return node
  if (typeof node === "number") return String(node)
  if (!node) return ""
  if (Array.isArray(node)) return node.map(extractText).join("")
  if (typeof node === "object" && "props" in node) {
    const element = node as unknown as { props?: { children?: React.ReactNode } }
    return extractText(element.props?.children)
  }
  return ""
}
