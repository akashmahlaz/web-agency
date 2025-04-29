"use client"
import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function EnhancedHeroSection() {
  const [activeDevice, setActiveDevice] = useState<"desktop" | "mobile">("desktop")

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveDevice(prev => (prev === "desktop" ? "mobile" : "desktop"))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="w-full py-16 md:py-28 lg:py-36 xl:py-44 bg-gradient-to-br from-blue-50/70 via-white to-purple-50/70 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,500px)] lg:gap-8 xl:gap-12 items-center">
          {/* Text Content */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <motion.h1
                className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl xl:text-[3.5rem] xl:leading-[1.15] text-gray-900 dark:text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                High-Converting Websites That{" "}
                <span className="relative whitespace-nowrap">
                  <span className="relative z-10 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                    Boost Sales by 150%
                  </span>
                  <span className="absolute bottom-0 left-0 h-3 w-full bg-blue-100/70 dark:bg-blue-900/20 z-0"></span>
                </span>
              </motion.h1>

              <motion.p
                className="max-w-[600px] text-lg text-gray-600 dark:text-gray-300 md:text-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              >
                Performance-driven web design with guaranteed results.{" "}
                <span className="font-medium text-gray-900 dark:text-white">
                  7-day delivery • Fixed pricing • Money-back guarantee
                </span>
              </motion.p>
            </div>

            <motion.div
              className="flex flex-col gap-3 min-[400px]:flex-row pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              <Button size="lg" asChild className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-blue-500/20 transition-all">
                <Link href="/start-project" className="flex items-center">
                  Get Your Free Website Audit
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800 dark:text-white">
                <Link href="/pages/case-studies" className="flex items-center">
                  View Case Studies
                </Link>
              </Button>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {[
                "7-Day Delivery Guarantee",
                "100% Money-Back Guarantee",
                "200+ Satisfied Clients"
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                <span className="font-semibold">Limited Time Offer:</span>
                <span className="ml-1">Free website audit (₹15,000 value)</span>
              </div>
            </motion.div>
          </div>

          {/* Device Showcase */}
          <div className="relative h-[400px] lg:h-[480px] xl:h-[520px]">
            <AnimatePresence mode="wait">
              {activeDevice === "desktop" ? (
                <motion.div
                  key="desktop"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex items-center justify-center px-4"
                >
                  <DesktopComparison />
                </motion.div>
              ) : (
                <motion.div
                  key="mobile"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <MobileComparison />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

function DesktopComparison() {
  return (
    <div className="relative w-full max-w-[90%] xl:max-w-[500px]">
      <div className="relative bg-gray-200 rounded-t-xl shadow-2xl h-[240px] w-full md:h-[260px] lg:h-[280px] dark:bg-gray-700">
        <div className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-[calc(100%+20px)] h-[200px] md:h-[220px] border-[6px] border-gray-800 rounded-t-lg bg-white overflow-hidden dark:border-gray-700">
          <div className="grid grid-cols-2 h-full">
            {/* Before Column */}
            <div className="relative border-r border-gray-200 bg-rose-50 dark:bg-rose-900/20">
              <div className="absolute top-2 left-2 bg-rose-100 px-2 py-1 rounded text-xs font-semibold text-rose-800 dark:bg-rose-900/30 dark:text-rose-200">
                BEFORE
              </div>
              <div className="p-4 h-full flex flex-col">
                <div className="space-y-2 mb-4">
                  <div className="h-5 bg-rose-200 rounded-full w-3/4 dark:bg-rose-700" />
                  <div className="h-4 bg-rose-200 rounded-full w-1/2 dark:bg-rose-700" />
                </div>
                <div className="flex-1 bg-rose-300/50 rounded-lg p-3 dark:bg-rose-800/50">
                  <div className="h-4 bg-rose-200 rounded-full mb-2 dark:bg-rose-700" />
                  <div className="h-4 bg-rose-200 rounded-full w-4/5 mb-3 dark:bg-rose-700" />
                  <div className="h-16 bg-rose-400/30 rounded mb-3 dark:bg-rose-700/50" />
                  <div className="flex gap-2">
                    <div className="h-6 w-16 bg-rose-500 rounded-full dark:bg-rose-600" />
                    <div className="h-6 w-16 bg-rose-300 rounded-full dark:bg-rose-700" />
                  </div>
                </div>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {['E-commerce', 'Blog', 'Portfolio'].map((type, i) => (
                    <span key={i} className="px-2 py-1 text-[10px] bg-rose-200 dark:bg-rose-700 rounded-full">{type}</span>
                  ))}
                </div>
                <div className="mt-3 text-xs text-rose-800 dark:text-rose-200">
                  Cluttered layout • Poor contrast • Weak CTAs
                </div>
              </div>
            </div>

            {/* After Column */}
            <div className="relative bg-blue-50 dark:bg-gray-800">
              <div className="absolute top-2 left-2 bg-green-100 px-2 py-1 rounded text-xs font-semibold text-green-800 dark:bg-green-900/30 dark:text-green-200">
                AFTER
              </div>
              <div className="p-4 h-full flex flex-col">
                <div className="space-y-2 mb-4">
                  <div className="h-5 bg-blue-200 rounded-full w-3/4 animate-pulse dark:bg-blue-700" />
                  <div className="h-4 bg-blue-200 rounded-full w-1/2 animate-pulse dark:bg-blue-700" />
                </div>
                <div className="flex-1 bg-blue-300/50 rounded-lg p-3 dark:bg-blue-800/50 shadow-inner">
                  <div className="h-4 bg-blue-200 rounded-full mb-2 dark:bg-blue-700" />
                  <div className="h-4 bg-blue-200 rounded-full w-4/5 mb-3 dark:bg-blue-700" />
                  <div className="h-16 bg-blue-400/30 rounded mb-3 dark:bg-blue-700/50" />
                  <div className="flex gap-2">
                    <div className="h-6 w-20 bg-blue-500 rounded-full dark:bg-blue-600" />
                    <div className="h-6 w-20 bg-blue-300 rounded-full dark:bg-blue-700" />
                  </div>
                </div>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {['Optimized', 'Modern', 'High-Converting'].map((type, i) => (
                    <span key={i} className="px-2 py-1 text-[10px] bg-green-200 dark:bg-green-700 rounded-full">{type}</span>
                  ))}
                </div>
                <div className="mt-3 text-xs text-green-800 dark:text-green-200">
                  Clean design • Strong contrast • Action-driven
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}


function MobileComparison() {
  return (
    <div className="relative w-[180px] md:w-[200px]">
      <div className="relative border-[8px] border-gray-800 rounded-[2rem] h-[340px] md:h-[380px] w-full bg-gray-800 shadow-2xl dark:border-gray-700">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-5 bg-gray-800 rounded-b-xl z-10 dark:bg-gray-700" />
        <div className="relative h-full w-full overflow-hidden rounded-[1.25rem] bg-white dark:bg-gray-900">
          <div className="grid grid-rows-2 h-full">
            {/* Before Section */}
            <div className="relative border-b border-gray-200 bg-rose-50 dark:bg-rose-900/20">
              <div className="absolute top-2 left-2 bg-rose-100 px-1.5 py-1 rounded text-[10px] font-semibold text-rose-800 dark:bg-rose-900/30 dark:text-rose-200">
                BEFORE
              </div>
              <div className="p-2 h-full flex flex-col">
                <div className="h-3 bg-rose-200 rounded-full mb-1 w-3/4 dark:bg-rose-700" />
                <div className="h-2 bg-rose-200 rounded-full mb-2 w-1/2 dark:bg-rose-700" />
                <div className="flex-1 bg-rose-300/50 rounded p-1 dark:bg-rose-800/50">
                  <div className="h-2 bg-rose-200 rounded-full mb-1 dark:bg-rose-700" />
                  <div className="h-12 bg-rose-400/30 rounded mb-1 dark:bg-rose-700/50" />
                </div>
                {/* Site Tags */}
                <div className="flex gap-1 mt-1 flex-wrap">
                  {['E-commerce', 'Blog'].map((type,i) => (
                    <span key={i} className="px-1 py-0.5 text-[8px] bg-rose-200 dark:bg-rose-700 rounded">{type}</span>
                  ))}
                </div>
                <div className="text-[8px] text-rose-800 mt-1 dark:text-rose-200">
                  Poor mobile experience
                </div>
              </div>
            </div>

            {/* After Section */}
            <div className="relative bg-blue-50 dark:bg-gray-800">
              <div className="absolute top-2 left-2 bg-green-100 px-1.5 py-1 rounded text-[10px] font-semibold text-green-800 dark:bg-green-900/30 dark:text-green-200">
                AFTER
              </div>
              <div className="p-2 h-full flex flex-col">
                <div className="h-3 bg-blue-200 rounded-full mb-1 animate-pulse dark:bg-blue-700" />
                <div className="h-2 bg-blue-200 rounded-full mb-2 w-3/4 animate-pulse dark:bg-blue-700" />
                <div className="flex-1 space-y-1">
                  <div className="h-4 bg-blue-300/50 rounded shadow-sm dark:bg-blue-800/50" />
                  <div className="h-4 bg-indigo-300/50 rounded shadow-sm dark:bg-indigo-800/50" />
                  <div className="h-4 bg-blue-300/50 rounded shadow-sm dark:bg-blue-800/50" />
                </div>
                {/* Site Tags */}
                <div className="flex gap-1 mt-1 flex-wrap">
                  {['E-commerce', 'Blog'].map((type,i) => (
                    <span key={i} className="px-1 py-0.5 text-[8px] bg-blue-200 dark:bg-indigo-700 rounded">{type}</span>
                  ))}
                </div>
                <div className="h-6 w-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full shadow-sm mt-1 flex items-center justify-center text-white text-[10px] font-medium px-2 dark:from-blue-700 dark:to-indigo-700">
                  Buy Now
                </div>
                <div className="text-[8px] text-green-700 mt-1 dark:text-green-300">
                  Optimized for mobile
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold rounded-full h-12 w-12 md:h-14 md:w-14 flex items-center justify-center shadow-lg border-2 border-white dark:border-gray-800">
            +150%
          </div>
        </div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1/4 h-1 rounded-full bg-gray-700 dark:bg-gray-600" />
      </div>
    </div>
  )
}