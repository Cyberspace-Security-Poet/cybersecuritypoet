import type { MDXRemoteProps } from "next-mdx-remote/rsc"
import Image from "next/image"
import Link from "next/link"
import { CodeBlock } from "./code-block"

export const mdxComponents: MDXRemoteProps["components"] = {
  h2: ({ children, id }) => (
    <h2
      id={id}
      className="border-l-4 border-primary pl-4 text-2xl font-bold mb-6 mt-12 text-foreground scroll-mt-24"
      style={{ fontFamily: "var(--font-display)" }}
    >
      {children}
    </h2>
  ),
  h3: ({ children, id }) => (
    <h3
      id={id}
      className="text-xl font-semibold mb-4 mt-8 text-accent scroll-mt-24"
      style={{ fontFamily: "var(--font-display)" }}
    >
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-muted-foreground leading-relaxed mb-4">{children}</p>
  ),
  a: ({ href, children }) => (
    <Link
      href={href ?? "#"}
      className="text-primary hover:text-primary/80 underline underline-offset-4 transition-colors"
    >
      {children}
    </Link>
  ),
  ul: ({ children }) => (
    <ul className="text-muted-foreground space-y-2 mb-4 ml-6 list-disc">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="text-muted-foreground space-y-2 mb-4 ml-6 list-decimal">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="leading-relaxed">{children}</li>
  ),
  blockquote: ({ children }) => (
    <blockquote
      className="border-l-2 border-accent/50 bg-accent/5 pl-4 py-2 my-4 italic text-muted-foreground"
      style={{ fontFamily: "var(--font-display)" }}
    >
      {children}
    </blockquote>
  ),
  code: ({ children, className }) => {
    // Inline code (no className means no language = inline)
    if (!className) {
      return (
        <code className="font-mono text-sm bg-secondary/50 border border-border/50 px-1.5 py-0.5 text-primary rounded">
          {children}
        </code>
      )
    }
    // Block code is handled by pre
    return <code className={className}>{children}</code>
  },
  pre: ({ children }) => {
    // Extract language from the code child
    const codeElement = children as React.ReactElement<{ className?: string; children: React.ReactNode }>
    const className = codeElement?.props?.className ?? ""
    return (
      <CodeBlock className={className}>
        <pre className="p-4 font-mono text-sm overflow-x-auto">{children}</pre>
      </CodeBlock>
    )
  },
  hr: () => (
    <hr className="my-8 border-border/30" />
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-6">
      <table className="w-full border border-border/60 font-mono text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-secondary/30 border-b border-border/60">{children}</thead>
  ),
  th: ({ children }) => (
    <th className="px-4 py-2 text-left text-foreground font-semibold">{children}</th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-2 text-muted-foreground border-t border-border/30">{children}</td>
  ),
  strong: ({ children }) => (
    <strong className="text-foreground font-semibold">{children}</strong>
  ),
  img: ({ src, alt }) => (
    <span className="block my-6">
      <Image
        src={src ?? ""}
        alt={alt ?? ""}
        width={800}
        height={400}
        className="w-full border border-border/60"
      />
    </span>
  ),
}
