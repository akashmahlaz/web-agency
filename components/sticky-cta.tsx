"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show the CTA after scrolling 30% of the viewport height
      const scrollThreshold = window.innerHeight * 0.3

      if (!hasScrolled && window.scrollY > scrollThreshold) {
        setHasScrolled(true)
        setTimeout(() => {
          setIsVisible(true)
        }, 1000) // Delay showing the CTA
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [hasScrolled])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t shadow-lg dark:border-gray-800"
        >
          <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-xl font-bold tracking-tight text-foreground dark:text-white">
                Ready to boost your sales by 150%?
              </h3>
              <p className="text-sm text-muted-foreground dark:text-gray-400">
                Get your free website audit & mockup today (Worth ₹15,000)
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
                <Link href="/free-audit" className="flex items-center gap-2">
                  Get Free Audit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-9 w-9 border border-red-300 hover:bg-muted" 
                onClick={() => setIsVisible(false)}
              >
                <X className="h-4 w-4 text-red-600 text-3xl" />
                <span className="sr-only">Close</span>
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
