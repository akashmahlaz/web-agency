import { ArrowRight, CheckCircle, Clock, Code, CreditCard, Gift, LayoutGrid, Repeat, Shield, Zap } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function OffersSection() {
  const offers = [
    {
      id: "audit",
      title: "Free Website Audit & Custom Mockup",
      description: "Discover untapped potential in your online presence",
      icon: Zap,
      features: [
        "Complete SEO & performance analysis",
        "Custom homepage design mockup",
        "Actionable recommendations report",
        "No obligation consultation call",
      ],
      cta: "Get Your Free Audit",
      link: "/free-audit",
      highlight: true,
    },
    {
      id: "fast-delivery",
      title: "Website in 7 Days",
      description: "Your complete website delivered in just one week",
      icon: Clock,
      features: [
        "Complete website in just 7 days",
        "Includes design, development & content",
        "Mobile-responsive & SEO-optimized",
        "Dedicated project manager",
      ],
      cta: "Start Your Fast-Track Site",
      link: "/fast-delivery",
    },
    {
      id: "guarantee",
      title: "100% Satisfaction Guarantee",
      description: "Love your website or get your money back",
      icon: Shield,
      features: [
        "Risk-free investment in your business",
        "Unlimited revisions until you're happy",
        "No questions asked money-back guarantee",
        "Transparent process & communication",
      ],
      cta: "See Our Guarantee",
      link: "/guarantee",
    },
    {
      id: "all-in-one",
      title: "All-in-One Website Package",
      description: "Everything you need to launch and maintain your site",
      icon: LayoutGrid,
      features: [
        "Professional custom design",
        "SEO optimization & setup",
        "1 year hosting included",
        "Monthly maintenance & updates",
        "Performance monitoring",
      ],
      cta: "View Complete Package",
      link: "/all-in-one-package",
    },
    {
      id: "niche-solutions",
      title: "Niche-Specific Solutions",
      description: "Tailored websites for your specific industry needs",
      icon: Code,
      features: [
        "Industry-specific design patterns",
        "Conversion-optimized for your audience",
        "Specialized features for your niche",
        "Competitor analysis included",
      ],
      cta: "Find Your Industry Solution",
      link: "/niche-solutions",
    },
    {
      id: "value-extras",
      title: "Value-Added Extras",
      description: "Bonus features to maximize your website's value",
      icon: Gift,
      features: [
        "Free logo design with any package",
        "WhatsApp priority support",
        "6 months free technical support",
        "Social media profile setup",
      ],
      cta: "Explore Free Extras",
      link: "/value-extras",
    },
    {
      id: "maintenance",
      title: "Recurring Maintenance Retainer",
      description: "Keep your website secure, updated and performing at its best",
      icon: Repeat,
      features: [
        "Monthly performance checks",
        "Regular content updates",
        "Security monitoring & updates",
        "Technical support & troubleshooting",
        "Monthly analytics reports",
      ],
      cta: "View Maintenance Plans",
      link: "/maintenance",
    },
    {
      id: "payment-terms",
      title: "Flexible Payment Terms",
      description: "Payment options that work for your business",
      icon: CreditCard,
      features: [
        "Pay only when you approve the design",
        "50/50 payment split option",
        "Monthly payment plans available",
        "No hidden fees or charges",
      ],
      cta: "See Payment Options",
      link: "/payment-terms",
    },
  ]

  return (
    <section className="w-full py-12 md:py-24 bg-slate-50" id="offers">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Special Offers</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Exclusive Benefits for Our Clients</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We go above and beyond to ensure your complete satisfaction and success.
            </p>
          </div>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 py-12 lg:grid-cols-2">
          {offers.map((offer) => (
            <Card key={offer.id} className={`flex flex-col ${offer.highlight ? "border-primary shadow-md" : ""}`}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-primary/10 p-2">
                    <offer.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>{offer.title}</CardTitle>
                    <CardDescription>{offer.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2">
                  {offer.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-primary shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={offer.highlight ? "default" : "outline"} asChild>
                  <Link href={offer.link}>
                    {offer.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
