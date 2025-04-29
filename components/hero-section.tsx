"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"

export function HeroSection() {
  const [count, setCount] = useState(3)

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <motion.h1
                className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Get Your Dream Website: <span className="text-primary">Transparent Pricing</span>, Expert Delivery.
              </motion.h1>
              <motion.p
                className="max-w-[600px] text-muted-foreground md:text-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                We build stunning, high-performance websites that convert visitors into customers. No hidden fees, no
                surprises.
              </motion.p>
            </div>
            <motion.div
              className="flex flex-col gap-2 min-[400px]:flex-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Button size="lg" asChild>
                <Link href="/start-project">
                  Start Your Project in {count} Clicks
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#pricing">View Pricing</Link>
              </Button>
            </motion.div>
            <motion.div
              className="flex items-center space-x-4 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="flex items-center">
                <CheckCircle className="mr-1 h-4 w-4 text-primary" />
                <span>30-Day Delivery</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="mr-1 h-4 w-4 text-primary" />
                <span>Money-Back Guarantee</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="mr-1 h-4 w-4 text-primary" />
                <span>24/7 Support</span>
              </div>
            </motion.div>
            <motion.div
              className="mt-4 text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <div className="inline-block rounded-full bg-muted px-3 py-1 text-xs">
                <span className="font-medium text-primary">Limited Time:</span> 20% off all packages this month
              </div>
            </motion.div>
          </div>
          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="relative w-full max-w-[500px] overflow-hidden rounded-xl border bg-background shadow-xl">
              <div className="flex h-10 items-center justify-start gap-2 border-b bg-muted px-4">
                <div className="h-2 w-2 rounded-full bg-red-500" />
                <div className="h-2 w-2 rounded-full bg-yellow-500" />
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <div className="ml-2 h-4 w-[60%] rounded-full bg-slate-200" />
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  <div className="h-8 w-[70%] rounded-full bg-slate-100" />
                  <div className="space-y-2">
                    <div className="h-4 w-full rounded-full bg-slate-100" />
                    <div className="h-4 w-[90%] rounded-full bg-slate-100" />
                    <div className="h-4 w-[80%] rounded-full bg-slate-100" />
                  </div>
                  <div className="flex gap-2">
                    <div className="h-8 w-24 rounded-full bg-primary" />
                    <div className="h-8 w-24 rounded-full bg-slate-100" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
