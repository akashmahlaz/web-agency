"use client"
import { useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Check } from "lucide-react"
import { Button } from "./ui/button"
import Link from "next/link"

export function PricingCalculator() {
  const [features, setFeatures] = useState(3)
  const [pages, setPages] = useState(5)
  const [support, setSupport] = useState(1) // 1=basic, 2=priority, 3=24/7

  const basePrice = 3000
  const featureCost = 500
  const pageCost = 200
  const supportCost = [0, 1000, 3000]

  const calculatePrice = () => {
    return basePrice + 
           (features * featureCost) + 
           (pages * pageCost) + 
           supportCost[support - 1]
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price)
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
      <h3 className="text-xl font-bold mb-6">Custom Project Estimator</h3>
      
      <div className="space-y-8">
        <div>
          <div className="flex justify-between mb-2">
            <label className="font-medium">Core Features</label>
            <span>{features}</span>
          </div>
          <Slider 
            value={[features]}
            onValueChange={(val) => setFeatures(val[0])}
            min={1}
            max={10}
            step={1}
          />
          <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-1">
            <span>Basic</span>
            <span>Advanced</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="font-medium">Number of Pages</label>
            <span>{pages}</span>
          </div>
          <Slider 
            value={[pages]}
            onValueChange={(val) => setPages(val[0])}
            min={1}
            max={20}
            step={1}
          />
          <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-1">
            <span>Landing Page</span>
            <span>Enterprise Site</span>
          </div>
        </div>

        <div>
          <label className="font-medium block mb-3">Support Level</label>
          <div className="grid gap-3">
            {[
              { id: 1, label: "Email Support", desc: "48h response time" },
              { id: 2, label: "Priority Support", desc: "4h response time" },
              { id: 3, label: "24/7 Dedicated", desc: "1h response SLA" }
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => setSupport(option.id)}
                className={`p-4 rounded-lg border text-left transition-all ${support === option.id ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${support === option.id ? 'border-blue-500 bg-blue-500' : 'border-gray-300 dark:border-gray-600'}`}>
                    {support === option.id && <Check className="h-3 w-3 text-white" />}
                  </div>
                  <div>
                    <div className="font-medium">{option.label}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{option.desc}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-lg border border-blue-100 dark:border-blue-900/30">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Estimated Cost</div>
              <div className="text-2xl font-bold">{formatPrice(calculatePrice())}</div>
            </div>
            <Button asChild>
              <Link href="/contact">
                Get Exact Quote
              </Link>
            </Button>
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            *Final price may vary based on project complexity
          </div>
        </div>
      </div>
    </div>
  )
}