import Link from "next/link"
import { Code, Rocket, ShieldCheck, Smartphone, ShoppingCart, Cloud, Database } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StickyBanner } from "@/components/sticky-banner"
import { StickyCTA } from "@/components/sticky-cta"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { ServiceCard } from "@/components/service-card"
import { FAQSection } from "@/components/faq-section"

export default function ServicesPage() {
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Custom Web Development",
      description: "Tailored solutions built with modern stacks (Next.js, Node.js, Python/Django)",
      features: [
        "Enterprise-grade architecture",
        "API integrations",
        "CMS development",
        "3-week average delivery time"
      ],
      outcomes: ["30% faster load times", "100% client retention"]
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "E-commerce Solutions",
      description: "Scalable online stores that convert visitors into buyers",
      features: [
        "Shopify/WordPress customization",
        "Payment gateway integration",
        "Inventory management",
        "PCI-DSS compliance"
      ],
      outcomes: ["Avg. 40% conversion lift", "24/7 support"]
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile App Development",
      description: "Native & cross-platform mobile experiences",
      features: [
        "React Native/Flutter development",
        "App Store optimization",
        "Push notification systems",
        "Biometric authentication"
      ],
      outcomes: ["4.9/5 app store ratings", "1M+ downloads managed"]
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud Solutions",
      description: "Secure & scalable cloud infrastructure",
      features: [
        "AWS/Azure/GCP architecture",
        "DevOps automation",
        "Disaster recovery",
        "Cost optimization"
      ],
      outcomes: ["99.99% uptime SLA", "40% infra cost reduction"]
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Data Engineering",
      description: "Turn raw data into business insights",
      features: [
        "Big Data pipelines",
        "Machine Learning integration",
        "Real-time analytics",
        "GDPR compliance"
      ],
      outcomes: ["70% faster decision making", "Petabyte-scale processing"]
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Cybersecurity",
      description: "Enterprise-grade protection",
      features: [
        "Penetration testing",
        "SOC2 compliance",
        "Zero-trust architecture",
        "24/7 monitoring"
      ],
      outcomes: ["100% breach prevention", "1hr incident response"]
    }
  ]

  const faqs = [
    {
      question: "What's your development process?",
      answer: "We follow agile methodology with 2-week sprints, daily standups, and client demo every Friday."
    },
    {
      question: "Do you offer ongoing maintenance?",
      answer: "Yes - 95% of clients opt for our priority support package with 15-minute response SLA."
    },
    {
      question: "Can we see similar projects?",
      answer: "We'll share relevant case studies after NDA signing. 150+ available across industries."
    },
    {
      question: "How do you ensure quality?",
      answer: "Triple-layer QA process: peer review, automated testing, and client acceptance checklist."
    }
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <StickyBanner />
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        {/* Same header as homepage */}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-28 bg-gradient-to-b from-blue-50/50 to-white dark:from-gray-900">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                Technology Solutions That
                <span className="block mt-3">Drive Business Outcomes</span>
              </h1>
              <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Full-stack development services with measurable impact - 87% of clients see ROI within 90 days
              </p>
              
              <div className="mt-8 flex justify-center gap-4">
                <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <Link href="/start-project">
                    Schedule Tech Audit
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="#pricing">
                    View Pricing
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Core Services Grid */}
        <section className="py-20 dark:bg-gray-950">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">
                Enterprise-Grade Development
                <span className="block mt-2 text-blue-600 dark:text-blue-400">Trusted by Industry Leaders</span>
              </h2>
              <p className="mt-4 text-gray-600 dark:text-gray-300">
                200+ successful deployments across 15 industries
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <ServiceCard 
                  key={index}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  features={service.features}
                  outcomes={service.outcomes}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Methodology Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Our Development Edge
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Why 94% of clients renew their contracts:
                </p>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <Rocket className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Rapid Deployment</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                        MVP delivery in 14 days using our pre-built modules
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Military-Grade Security</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                        SOC2 compliant infrastructure with daily vulnerability scans
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <Cloud className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Cloud-Native Architecture</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                        Auto-scaling solutions that handle 10M+ monthly users
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 shadow-xl">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 space-y-6">
                  <h3 className="text-xl font-bold">Typical Project Flow</h3>
                  <div className="space-y-4">
                    {[
                      { phase: "Discovery", duration: "3 Days" },
                      { phase: "Prototyping", duration: "5 Days" },
                      { phase: "Development", duration: "2-6 Weeks" },
                      { phase: "QA & Launch", duration: "1 Week" },
                    ].map((step, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                        <span className="font-medium">Phase {index + 1}: {step.phase}</span>
                        <span className="text-sm text-gray-600 dark:text-gray-300">{step.duration}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    *85% of features delivered in initial phase
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection faqs={faqs} />

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="container px-4 md:px-6 mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Tech Stack?
            </h2>
            <p className="text-blue-100 max-w-xl mx-auto mb-8">
              Schedule a free 45-minute consultation with our CTO
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <Link href="/contact">
                  Book Strategy Session
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-white border-white hover:bg-white/10">
                <Link href="tel:+1-555-123-4567">
                  Call Now
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <StickyCTA />
      </main>

      {/* Same footer as homepage */}
    </div>
  )
}