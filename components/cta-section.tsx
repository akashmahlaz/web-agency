"use client"
import React from "react"
import Link from "next/link"
import { ArrowRight, Zap, CalendarCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function PremiumCTASection() {
  return (
    <section className="w-full py-16 md:py-28 lg:py-32 bg-gradient-to-br from-primary to-primary-600 text-primary-foreground relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-32 h-32 rounded-full bg-white blur-xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-40 h-40 rounded-full bg-white blur-xl"></div>
      </div>

      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center rounded-full bg-primary-foreground/10 px-4 py-2 text-sm font-medium mb-6 backdrop-blur-sm border border-primary-foreground/20">
            <Zap className="h-4 w-4 mr-2 fill-current" />
            Limited Availability
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
            Ready to <span className="bg-gradient-to-r from-amber-300 to-white bg-clip-text text-transparent">Elevate</span> Your Digital Presence?
          </h2>

          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mb-8 leading-relaxed">
            Join 200+ businesses who've transformed their online results with our proven framework. 
            Get started risk-free with our 100% satisfaction guarantee.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-6">
            <Button 
              size="lg" 
              className="px-8 py-6 text-base font-medium bg-white text-primary hover:bg-white/90 shadow-lg hover:shadow-white/20 transition-all transform hover:-translate-y-0.5"
              asChild
            >
              <Link href="/start-project" className="flex items-center">
                Start Your Project Now
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-base font-medium bg-transparent text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 hover:border-primary-foreground/40"
              asChild
            >
              <Link href="/consultation" className="flex items-center">
                <CalendarCheck className="h-4 w-4 mr-2" />
                Book Strategy Session
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-amber-400 mr-2 animate-pulse"></div>
              <span>Only 2 spots remaining this month</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}