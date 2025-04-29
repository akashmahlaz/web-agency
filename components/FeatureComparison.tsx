"use client"
import { useState } from "react"

export function FeatureComparison() {
  const [activeTab, setActiveTab] = useState<"all" | "design" | "dev" | "support">("all")

  const features = [
    {
      name: "UI/UX Design",
      category: "design",
      starter: "Basic templates",
      growth: "Custom design system",
      enterprise: "Dedicated designer"
    },
    {
      name: "Development Time",
      category: "dev",
      starter: "3-4 weeks",
      growth: "4-6 weeks",
      enterprise: "Dedicated team"
    },
    {
      name: "Support SLA",
      category: "support",
      starter: "Email (48h)",
      growth: "Priority (4h)",
      enterprise: "24/7 (1h)"
    },
    {
      name: "Revisions",
      category: "design",
      starter: "1 round",
      growth: "3 rounds",
      enterprise: "Unlimited"
    },
    {
      name: "API Integrations",
      category: "dev",
      starter: "1 integration",
      growth: "3 integrations",
      enterprise: "Unlimited"
    },
    {
      name: "Analytics",
      category: "dev",
      starter: "Basic",
      growth: "Standard",
      enterprise: "Advanced"
    }
  ]

  const filteredFeatures = activeTab === "all" 
    ? features 
    : features.filter(f => f.category === activeTab)

  return (
    <div className="mt-16">
      <div className="flex overflow-x-auto pb-2 mb-6">
        {[
          { id: "all", label: "All Features" },
          { id: "design", label: "Design" },
          { id: "dev", label: "Development" },
          { id: "support", label: "Support" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-full whitespace-nowrap mr-2 text-sm font-medium ${activeTab === tab.id ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-50 dark:bg-gray-800">
              <th className="text-left p-4 font-semibold">Feature</th>
              <th className="p-4 font-semibold">Starter</th>
              <th className="p-4 font-semibold">Growth</th>
              <th className="p-4 font-semibold">Enterprise</th>
            </tr>
          </thead>
          <tbody>
            {filteredFeatures.map((feature, i) => (
              <tr key={i} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="p-4 font-medium">{feature.name}</td>
                <td className="p-4 text-center">{feature.starter}</td>
                <td className="p-4 text-center">
                  <span className="font-medium text-blue-600 dark:text-blue-400">
                    {feature.growth}
                  </span>
                </td>
                <td className="p-4 text-center">{feature.enterprise}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}