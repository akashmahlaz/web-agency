"use client"
import React from "react"
import Link from "next/link"
import { ArrowRight, BarChart, Check, Clock, DollarSign, TrendingUp, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      id: "fintech-platform",
      title: "FinTech Payment Gateway",
      excerpt: "Scaled transaction processing from $2M to $50M monthly volume",
      industry: "Financial Technology",
      timeline: "6 months",
      results: [
        { metric: "400%", label: "Throughput increase" },
        { metric: "$1.2M", label: "Annual infra savings" },
        { metric: "99.99%", label: "Uptime SLA" }
      ],
      challenge: "Legacy system couldn't handle Black Friday traffic spikes, causing 14% transaction failures during peak hours.",
      solution: "Built a cloud-native payment processor with auto-scaling and regional failover.",
      coverImage: "/fintech-case.jpg"
    },
    {
      id: "healthcare-saas",
      title: "Healthcare Analytics SaaS",
      excerpt: "Reduced patient readmission predictions from 8 hours to 12 minutes",
      industry: "Healthcare Technology",
      timeline: "9 months",
      results: [
        { metric: "40x", label: "Faster predictions" },
        { metric: "92%", label: "Accuracy improvement" },
        { metric: "$4.8M", label: "Series B raised" }
      ],
      challenge: "Machine learning models took 8+ hours to run, making real-time decisions impossible for clinicians.",
      solution: "Implemented distributed ML pipeline with GPU acceleration and real-time data streaming.",
      coverImage: "/healthcare-case.jpg"
    },
    {
      id: "ecommerce-replatform",
      title: "E-Commerce Replatforming",
      excerpt: "Migrated 1.2M SKUs from Magento to headless architecture",
      industry: "Retail",
      timeline: "5 months",
      results: [
        { metric: "3.2s → 0.8s", label: "Page load time" },
        { metric: "28%", label: "Conversion lift" },
        { metric: "$9.4M", label: "First-year revenue impact" }
      ],
      challenge: "Monolithic architecture couldn't support holiday traffic, crashing during peak sales events.",
      solution: "Designed microservices-based headless commerce platform with edge caching.",
      coverImage: "/ecommerce-case.jpg"
    }
  ]

  const resultsFramework = [
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Revenue Impact",
      description: "Average $3.8M first-year revenue increase across projects"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Performance Gains",
      description: "4-10x improvement in key operational metrics"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Time Savings",
      description: "78% reduction in processing times for critical workflows"
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      {/* Hero Section */}
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Proven Impact</span>
          <span className="block mt-3">Across Industries</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          87% of our clients achieve measurable ROI within 6 months. Here's how.
        </p>
      </div>

      {/* Results Framework */}
      <div className="grid md:grid-cols-3 gap-8 mb-20">
        {resultsFramework.map((item, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -5 }}
            className="bg-white dark:bg-gray-900 p-6 rounded-xl border shadow-sm"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Case Studies Grid */}
      <div className="space-y-16 mb-20">
        {caseStudies.map((caseStudy, index) => (
          <motion.div 
            key={caseStudy.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8 items-center border-b pb-16"
          >
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
              {/* Replace with Next/Image in production */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10" />
              <div className="absolute bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent w-full p-6">
                <h3 className="text-xl font-bold text-white">{caseStudy.title}</h3>
                <p className="text-blue-200">{caseStudy.excerpt}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/10 px-3 py-1 rounded-full text-sm text-blue-600 dark:text-blue-300">
                  {caseStudy.industry}
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/10 px-3 py-1 rounded-full text-sm text-purple-600 dark:text-purple-300">
                  {caseStudy.timeline}
                </div>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold">{caseStudy.title}</h2>
              
              <div className="grid grid-cols-3 gap-4">
                {caseStudy.results.map((result, i) => (
                  <div key={i} className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                    <div className="text-xl font-bold text-blue-600 dark:text-blue-300">{result.metric}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">{result.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">The Challenge</h4>
                  <p className="text-gray-600 dark:text-gray-300">{caseStudy.challenge}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Our Solution</h4>
                  <p className="text-gray-600 dark:text-gray-300">{caseStudy.solution}</p>
                </div>
              </div>

              <Button asChild variant="outline" className="group">
                <Link href={`/case-studies/${caseStudy.id}`} className="flex items-center">
                  Read Full Case Study
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Methodology Section */}
      <div className="bg-gray-50 dark:bg-gray-900 p-12 rounded-2xl mb-20">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Client Success Framework</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              step: "01",
              title: "Diagnostic Audit",
              description: "72-point technical assessment identifying bottlenecks",
              icon: <BarChart className="w-6 h-6" />
            },
            {
              step: "02",
              title: "Impact Mapping",
              description: "Align technical work with business KPIs",
              icon: <TrendingUp className="w-6 h-6" />
            },
            {
              step: "03",
              title: "Outcome-Driven Sprints",
              description: "2-week deliverables tied to metrics",
              icon: <Check className="w-6 h-6" />
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{item.description}</p>
              <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-700 w-fit text-blue-600 dark:text-blue-300">
                {item.icon}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready for Similar Results?
        </h2>
        <p className="text-blue-100 max-w-xl mx-auto mb-8">
          Our technical directors will analyze your current setup and propose a customized solution.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
            <Link href="/contact">
              Get Free Audit
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-white border-white hover:bg-white/10">
            <Link href="tel:+1-555-123-4567">
              Call CTO Directly
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}