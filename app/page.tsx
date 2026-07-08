import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { HTBSection } from "@/components/htb-section"
import { VulnlabSection } from "@/components/vulnlab-section"
import { OSCPInsightsSection } from "@/components/oscp-insights-section"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <HTBSection />
      <VulnlabSection />
      <OSCPInsightsSection />
      <AboutSection />
      <Footer />
    </main>
  )
}
