"use client"

import { useEffect, useState } from "react"
import { ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  const toggleVisibility = () => {
    if (typeof window !== 'undefined') {
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }
  }

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener("scroll", toggleVisibility)
      return () => {
        window.removeEventListener("scroll", toggleVisibility)
      }
    }
  }, [])

  return (
    isVisible && (
      <Button
        onClick={scrollToTop}
        size="icon"
        className="fixed bottom-8 right-8 z-40 rounded-none border border-border/60 bg-card/80 backdrop-blur-sm hover:bg-card hover:border-primary/50 transition-all duration-300 group"
        aria-label="回到顶部"
      >
        <ChevronUp className="w-5 h-5 text-primary group-hover:text-primary/80 transition-colors" />
      </Button>
    )
  )
}
