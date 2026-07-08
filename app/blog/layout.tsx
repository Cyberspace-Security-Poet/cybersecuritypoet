import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        {children}
      </div>
      <Footer />
    </main>
  )
}
