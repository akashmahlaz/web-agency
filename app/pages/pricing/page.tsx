"use client"
import { useState } from "react"
import { Check, Zap, Rocket, Briefcase, Clock, Shield, BarChart, Users, Globe, Code, Cloud, Server, Lock, Handshake, ShieldCheck } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function PricingPage() {
  const [activeTab, setActiveTab] = useState<"all" | "design" | "dev" | "support">("all")
  const [teamType, setTeamType] = useState<"agency" | "freelance" | "internal">("agency")
  const [currency, setCurrency] = useState<"USD" | "EUR" | "GBP" | "INR">("USD")
  const [amount, setAmount] = useState(25000)

  // Data
  const competitorPricing = {
    freelancers: { hourly: "$30-80", project: "$3k-10k" },
    agencies: { hourly: "$100-250", project: "$15k-50k+" },
    offshore: { hourly: "$15-40", project: "$2k-8k" }
  }

  const pricingTiers = [
    {
      type: "Productized",
      title: "Launch Pad",
      price: 8500,
      bestFor: "Pre-seed startups & MVPs",
      comparison: "67% cheaper than agency rates",
      features: [
        { icon: <Clock className="w-5 h-5" />, text: "3-week delivery" },
        { icon: <Code className="w-5 h-5" />, text: "1 core feature" },
        { icon: <Cloud className="w-5 h-5" />, text: "Basic hosting" },
        { icon: <Check className="w-5 h-5" />, text: "3 revisions" }
      ],
      cta: "Start MVP"
    },
    {
      type: "Value-Based",
      title: "Growth Engine",
      price: 25000,
      bestFor: "Series A scaling",
      comparison: "40% faster time-to-market",
      features: [
        { icon: <Rocket className="w-5 h-5" />, text: "2-week sprint cycles" },
        { icon: <Server className="w-5 h-5" />, text: "Scalable architecture" },
        { icon: <BarChart className="w-5 h-5" />, text: "Performance analytics" },
        { icon: <Users className="w-5 h-5" />, text: "Dedicated team" }
      ],
      cta: "Scale Now"
    },
    {
      type: "Enterprise",
      title: "Market Leader",
      price: 75000,
      bestFor: "Public companies & enterprises",
      comparison: "24/7 SLA compliance",
      features: [
        { icon: <Globe className="w-5 h-5" />, text: "Multi-region deployment" },
        { icon: <Shield className="w-5 h-5" />, text: "Enterprise security" },
        { icon: <Briefcase className="w-5 h-5" />, text: "Board reporting" },
        { icon: <Users className="w-5 h-5" />, text: "C-level access" }
      ],
      cta: "Contact Execs"
    }
  ]

  const currencyRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    INR: 83.12
  }

  const teamRates = {
    agency: { rate: 185, count: 6, overhead: 42 },
    freelance: { rate: 65, count: 2, overhead: 15 },
    internal: { rate: 135, count: 4, overhead: 65 }
  }

  // Calculations
  const calculateTeamCost = (type: keyof typeof teamRates) => 
    (teamRates[type].rate * 160 * teamRates[type].count) + 
    (teamRates[type].rate * teamRates[type].overhead/100)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0
    }).format(price * currencyRates[currency])
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      {/* Competitive Context Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl mb-20 grid md:grid-cols-3 gap-6 text-center"
      >
        <div>
          <h3 className="font-semibold mb-2">Freelancers</h3>
          <p className="text-2xl text-blue-600 dark:text-blue-300">
            {competitorPricing.freelancers.project}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            (Limited support)
          </p>
        </div>
        <div className="border-x">
          <h3 className="font-semibold mb-2">Typical Agencies</h3>
          <p className="text-2xl text-purple-600 dark:text-purple-300">
            {competitorPricing.agencies.project}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            (6+ month timelines)
          </p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Offshore Teams</h3>
          <p className="text-2xl text-amber-600 dark:text-amber-300">
            {competitorPricing.offshore.project}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            (Communication barriers)
          </p>
        </div>
      </motion.div>

      {/* Value Proposition Header */}
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Founder-Focused Pricing
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Pay for outcomes, not hours. 92% client retention rate since 2015.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-28">
        {pricingTiers.map((tier, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="border rounded-2xl p-8 relative overflow-hidden bg-white dark:bg-gray-900"
          >
            <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1 text-sm rounded-bl-xl">
              {tier.type}
            </div>
            
            <div className="space-y-6">
              <div className="border-b pb-6">
                <h2 className="text-3xl font-bold mb-2">{tier.title}</h2>
                <div className="text-4xl font-bold mb-4">{formatPrice(tier.price)}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Ideal for: {tier.bestFor}
                </div>
              </div>

              <div className="space-y-6">
                {tier.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300">
                      {feature.icon}
                    </div>
                    <span>{feature.text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button
                  asChild
                  size="xl"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Link href="/contact">
                    {tier.cta} → 
                  </Link>
                </Button>
                <div className="text-center mt-3 text-sm text-blue-600 dark:text-blue-300">
                  {tier.comparison}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Interactive Cost Comparison Tool */}
      <div className="bg-white dark:bg-gray-900 p-8 rounded-xl border mb-20">
        <h3 className="text-2xl font-bold mb-6">True Cost Analysis</h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {Object.keys(teamRates).map((type) => (
            <button
              key={type}
              onClick={() => setTeamType(type as keyof typeof teamRates)}
              className={`p-4 rounded-lg text-left ${teamType === type ? 'border-2 border-blue-500' : 'border'}`}
            >
              <div className="capitalize font-semibold mb-2">{type}</div>
              <div className="text-2xl">
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: currency,
                  maximumFractionDigits: 0
                }).format(calculateTeamCost(type as keyof typeof teamRates) * currencyRates[currency])}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Annual cost</div>
            </button>
          ))}
        </div>
        <div className="text-center text-xl">
          <span className="text-blue-600 dark:text-blue-300">Our fixed price:</span> 
          {" "}{formatPrice(175000)} (59% savings)
        </div>
      </div>

      {/* Dynamic Currency Converter */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border mb-20">
        <h3 className="text-2xl font-bold mb-6">Currency Converter</h3>
        <div className="flex gap-4 items-center mb-4">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="p-2 border rounded w-32"
          />
          <select 
            value={currency}
            onChange={(e) => setCurrency(e.target.value as any)}
            className="p-2 border rounded"
          >
            {Object.keys(currencyRates).map((curr) => (
              <option key={curr} value={curr}>{curr}</option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          {Object.entries(currencyRates).map(([curr, rate]) => (
            <div key={curr} className="flex justify-between">
              <span>{curr}</span>
              <span>
                {new Intl.NumberFormat(undefined, {
                  style: 'currency',
                  currency: curr
                }).format(amount * rate)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Enterprise Risk Reversal */}
      <div className="bg-green-50 dark:bg-green-900/20 p-8 rounded-xl text-center mb-20">
        <h3 className="text-2xl font-bold mb-4">Zero-Risk Commitment</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: <ShieldCheck className="w-6 h-6" />, text: "30-day money-back guarantee" },
            { icon: <Lock className="w-6 h-6" />, text: "IP ownership from day one" },
            { icon: <Handshake className="w-6 h-6" />, text: "Termination protection clause" }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 justify-center">
              {item.icon}
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Implementation Timeline Visual */}
      <div className="space-y-8 mb-20">
        <h3 className="text-2xl font-bold">Enterprise-Grade Velocity</h3>
        <div className="relative h-2 bg-gray-200 rounded-full">
          <div className="absolute h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full w-3/4">
            <div className="absolute -right-1 top-1/2 -translate-y-1/2 bg-white border-2 border-blue-500 w-4 h-4 rounded-full" />
          </div>
        </div>
        <div className="flex justify-between text-gray-600 dark:text-gray-300">
          <div>
            <div className="font-semibold">Industry Avg.</div>
            <div>6-9 months</div>
          </div>
          <div className="text-right">
            <div className="font-semibold">Our Process</div>
            <div>10-12 weeks</div>
          </div>
        </div>
      </div>

      {/* Security/Compliance Badge Wall */}
      <div className="flex flex-wrap justify-center gap-8 py-12 border-y mb-20">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm flex items-center justify-center h-14 w-40">
          SOC2 Certified
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm flex items-center justify-center h-14 w-40">
          GDPR Compliant
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm flex items-center justify-center h-14 w-40">
          HIPAA Ready
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm flex items-center justify-center h-14 w-40">
          AWS Partner
        </div>
      </div>

      {/* Team Composition Breakdown */}
      <div className="space-y-6 mb-20">
        <h3 className="text-2xl font-bold">Your Dedicated Squad</h3>
        {[
          { role: "Technical Lead", experience: "15+ years", cost: "$210/hr market rate" },
          { role: "Senior Developer", experience: "8+ years", cost: "$160/hr market rate" },
          { role: "UX Architect", experience: "12+ years", cost: "$180/hr market rate" }
        ].map((member, i) => (
          <div key={i} className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div>
              <div className="font-semibold">{member.role}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">{member.experience} experience</div>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">{member.cost}</div>
          </div>
        ))}
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          *All included in fixed project price - 63% savings vs hourly
        </p>
      </div>

      {/* Final CTA */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-12 rounded-2xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to Transform Your Business?
        </h2>
        <p className="text-blue-100 max-w-xl mx-auto mb-8">
          Get a free 30-minute consultation with our technical director
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
            <Link href="/contact">
              Get Custom Quote
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-white border-white hover:bg-white/10">
            <Link href="/case-studies">
              See Case Studies
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}