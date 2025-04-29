"use client"

import { useState, useEffect } from "react"
import { ArrowRight, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function StickyBanner() {
  const [isVisible, setIsVisible] = useState(true)
  const [currentOffer, setCurrentOffer] = useState(0)

  const offers = [
    {
      text: "🔥 Limited Time: Get a Free Website Audit & Custom Homepage Mockup",
      cta: "Claim Now",
      link: "/free-audit",
      highlight: "Worth ₹15,000",
    },
    {
      text: "⚡ Need a website ASAP? Get your site live in just 7 days!",
      cta: "Learn More",
      link: "/fast-delivery",
      highlight: "7-Day Delivery",
    },
    {
      text: "✅ 100% Satisfaction Guarantee on all our web development services",
      cta: "See Details",
      link: "/guarantee",
      highlight: "Money Back",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentOffer((prev) => (prev + 1) % offers.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [offers.length])

  if (!isVisible) return null

  return (
    <div className="sticky top-0 z-50 w-full bg-gradient-to-r from-primary via-primary to-primary-600 text-primary-foreground border-b border-primary-800/20">
      <div className="container flex items-center justify-between py-2.5 px-4">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentOffer}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="flex-1 text-center sm:text-left flex items-center justify-center sm:justify-start gap-3"
          >
            <p className="text-sm font-medium">{offers[currentOffer].text}</p>
            <div className="hidden sm:block">
              <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
                {offers[currentOffer].highlight}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center gap-3">
          <Button 
            size="sm" 
            variant="secondary" 
            className="bg-white hover:bg-white/90 text-primary font-medium shadow-sm"
            asChild
          >
            <Link href={offers[currentOffer].link} className="flex items-center gap-2">
              {offers[currentOffer].cta}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-white/80 hover:text-white hover:bg-white/10"
            onClick={() => setIsVisible(false)}
          >
            <X className="h-4 w-4 text-red-600 text-3xl" />
            <span className="sr-only">Close</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
