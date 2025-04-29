import { Code, Gauge, Globe, Layers, ShieldCheck, Zap } from "lucide-react"

export function FeatureSection() {
  const features = [
    {
      title: "Blazing-Fast Performance",
      description: "Engineered for speed with consistent 90+ PageSpeed scores. Reduce bounce rates and boost engagement with near-instant load times.",
      icon: Zap,
      highlight: true
    },
    {
      title: "SEO-Optimized Architecture",
      description: "Technical SEO foundations that help you rank higher. Structured data, semantic HTML, and optimized metadata built-in.",
      icon: Globe,
    },
    {
      title: "Flawless Responsiveness",
      description: "Pixel-perfect across all devices. Our mobile-first approach ensures seamless experiences from smartphones to 4K displays.",
      icon: Layers,
    },
    {
      title: "Clean, Scalable Code",
      description: "Future-proof development with modular, well-documented code. Easy to maintain, update, and scale as your business grows.",
      icon: Code,
    },
    {
      title: "Enterprise-Grade Security",
      description: "Protect your business with HTTPS, CSP, and regular security audits. We implement OWASP standards to safeguard your data.",
      icon: ShieldCheck,
      highlight: true
    },
    {
      title: "Conversion-Focused Design",
      description: "Data-driven layouts that guide users to action. Strategic CTAs, minimized friction, and optimized user flows to maximize ROI.",
      icon: Gauge,
    },
  ]

  return (
    <section className="w-full py-16 md:py-28 lg:py-32 bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center justify-center space-y-6 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary dark:text-primary-foreground transition-all hover:bg-primary/20 dark:hover:bg-primary/30">
            <Zap className="h-4 w-4 mr-2" />
            Why We're Different
          </div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
            Engineered for Digital Excellence
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 md:text-xl">
            Our methodology combines cutting-edge technology with proven conversion principles to deliver measurable business results.
          </p>
        </div>

        <div className="mx-auto grid gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-6xl lg:grid-cols-3 mt-16">
          {features.map((feature) => (
            <div 
              key={feature.title} 
              className={`relative p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 shadow-sm hover:shadow-md transition-all ${feature.highlight ? 'ring-2 ring-primary/20 dark:ring-primary/30' : ''}`}
            >
              {feature.highlight && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-xs font-medium rounded-bl-lg rounded-tr-lg">
                  Premium
                </div>
              )}
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${feature.highlight ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground' : 'bg-gray-100 dark:bg-gray-800'}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}