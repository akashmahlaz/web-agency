"use client"
import { useState } from "react"
import { Check, ChevronDown } from "lucide-react"

export function ExpandableFeatures() {
  const [expanded, setExpanded] = useState(false)
  
  const allFeatures = [
    "Custom UI/UX Design",
    "Responsive Development",
    "Performance Optimization",
    "SEO Foundation",
    "Basic Analytics Setup",
    "1 CMS Integration",
    "Contact Form",
    "Social Media Integration",
    "Basic Security Setup",
    "3rd Party API Integration",
    "Payment Gateway Setup",
    "Multi-language Support",
    "Advanced Animations",
    "User Authentication",
    "Database Architecture",
    "Enterprise Security",
    "Dedicated DevOps",
    "24/7 Monitoring",
    "SLA Guarantee",
    "Quarterly Strategy Sessions"
  ]

  const visibleFeatures = expanded ? allFeatures : allFeatures.slice(0, 8)

  return (
    <div className="mt-12">
      <h3 className="text-xl font-bold mb-6">Complete Feature Breakdown</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleFeatures.map((feature, i) => (
          <div key={i} className="flex items-start gap-3">
            <Check className="h-5 w-5 text-green-500 dark:text-green-400 mt-0.5 flex-shrink-0" />
            <span>{feature}</span>
          </div>
        ))}
      </div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-6 flex items-center text-blue-600 dark:text-blue-400 font-medium"
      >
        {expanded ? 'Show less' : 'Show all features'}
        <ChevronDown className={`ml-1 w-5 h-5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </button>
    </div>
  )
}