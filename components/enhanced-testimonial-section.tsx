import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Star, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function EnhancedTestimonialSection() {
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "CEO, FashionHub",
      quote: "Our revenue skyrocketed 150% in just 60 days after WebX's e-commerce overhaul. Their conversion-focused design paid for itself within weeks.",
      metric: "150%",
      metricLabel: "Revenue Growth",
      image: "/testimonials/priya-sharma.jpg",
      stats: [
        { value: "150%", label: "Revenue Increase" },
        { value: "35%", label: "Higher AOV" },
        { value: "25%", label: "Lower Bounce Rate" }
      ],
      beforeAfter: true
    },
    {
      id: 2,
      name: "Rahul Mehta",
      role: "CTO, TechStart (YC '23)",
      quote: "WebX delivered our SaaS platform 2 weeks early while maintaining flawless code quality. Their technical expertise accelerated our funding round.",
      metric: "2 Weeks",
      metricLabel: "Early Delivery",
      image: "/testimonials/rahul-mehta.jpg",
      highlight: true
    },
    {
      id: 3,
      name: "Ananya Patel",
      role: "CMO, GrowthCo",
      quote: "70% of our enterprise leads now come through our WebX-optimized site. Their data-driven approach transformed our marketing funnel.",
      metric: "70%",
      metricLabel: "Lead Increase",
      image: "/testimonials/ananya-patel.jpg"
    },
    {
      id: 4,
      name: "Vikram Singh",
      role: "Founder, LocalBiz Chain",
      quote: "We achieved 35% higher conversions immediately post-launch. WebX's local SEO strategy tripled our foot traffic from online searches.",
      metric: "35%",
      metricLabel: "Conversion Lift",
      image: "/testimonials/vikram-singh.jpg"
    }
  ]

  const certifications = [
    { name: "Google Premier Partner", image: "/certifications/google-partner.png" },
    { name: "Shopify Plus Certified", image: "/certifications/shopify-partner.png" },
    { name: "AWS Advanced Tier", image: "/certifications/aws-certified.png" },
    { name: "Meta Business Partner", image: "/certifications/meta-partner.png" },
    { name: "Clutch Top Developer", image: "/certifications/clutch-badge.png" },
  ]

  return (
    <section className="w-full py-16 md:py-28 lg:py-32 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900" id="results">
      <div className="container px-4 md:px-6 mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary dark:text-primary-foreground mb-6">
            <Quote className="h-4 w-4 mr-2" />
            Proven Business Outcomes
          </div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
            Real Revenue Growth Our Clients Achieve
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Don't take our word for it - see the measurable impact we've delivered for 200+ businesses
          </p>
        </div>

        {/* Featured Case Study */}
        <div className="mx-auto max-w-6xl mb-20 group">
          <Card className="overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2">
                {/* Testimonial Content */}
                <div className="bg-gradient-to-br from-primary to-primary-600 p-10 text-white">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-300 text-amber-300" />
                    ))}
                  </div>

                  <blockquote className="text-2xl font-medium leading-relaxed mb-8">
                    "WebX transformed our outdated e-commerce site into a conversion machine that generated ₹2.8Cr in Q1 revenue - a 150% increase from previous quarters."
                  </blockquote>

                  <div className="flex items-center gap-5">
                    <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-white/20">
                      <Image
                        src="/testimonials/priya-sharma.jpg"
                        width={64}
                        height={64}
                        alt="Priya Sharma"
                        className="object-cover"
                        priority
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-lg">Priya Sharma</p>
                      <p className="text-primary-100">CEO, FashionHub</p>
                    </div>
                  </div>
                </div>

                {/* Case Study Metrics */}
                <div className="p-10">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-10 w-1 bg-primary rounded-full"></div>
                    <h3 className="text-2xl font-bold">FashionHub E-Commerce Transformation</h3>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {[
                      { value: "150%", label: "Revenue Growth" },
                      { value: "35%", label: "Higher AOV" },
                      { value: "25%", label: "Lower Bounce Rate" }
                    ].map((stat, i) => (
                      <div key={i} className="rounded-xl bg-primary/5 p-4 text-center border border-primary/10">
                        <div className="text-3xl font-bold text-primary dark:text-primary-500">{stat.value}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="rounded-xl border overflow-hidden bg-gray-50 dark:bg-gray-800">
                      <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300 text-xs font-medium px-3 py-2 flex items-center gap-1">
                        <div className="h-2 w-2 rounded-full bg-red-500"></div>
                        BEFORE
                      </div>
                      <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600"></div>
                    </div>
                    <div className="rounded-xl border overflow-hidden bg-gray-50 dark:bg-gray-800">
                      <div className="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-300 text-xs font-medium px-3 py-2 flex items-center gap-1">
                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                        AFTER
                      </div>
                      <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600"></div>
                    </div>
                  </div>

                  <Button className="w-full h-12 text-base group-hover:bg-primary/90" asChild>
                    <Link href="/case-studies/fashionhub">
                      Read Full Case Study
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Testimonial Grid */}
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(1).map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className={`relative overflow-hidden border-0 shadow-md hover:shadow-lg transition-all ${testimonial.highlight ? 'ring-2 ring-primary/30' : ''}`}
            >
              {testimonial.highlight && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-xs font-medium rounded-bl-lg">
                  Featured
                </div>
              )}
              <div className="absolute top-0 right-0 bg-primary/10 px-3 py-2 rounded-bl-lg text-right">
                <div className="text-xl font-bold text-primary dark:text-primary-500">{testimonial.metric}</div>
                <div className="text-xs text-primary/80 dark:text-primary-400">{testimonial.metricLabel}</div>
              </div>
              <CardContent className="p-8">
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-primary/20">
                    <Image
                      src={testimonial.image}
                      width={48}
                      height={48}
                      alt={testimonial.name}
                      className="object-cover bg-gray-100 dark:bg-gray-800"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-20 pt-10 border-t border-gray-200 dark:border-gray-800">
          <div className="text-center mb-8">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 tracking-wider">
              TRUSTED BY INDUSTRY LEADERS WORLDWIDE
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {certifications.map((cert, index) => (
              <div 
                key={index} 
                className="grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100"
                title={cert.name}
              >
                <Image
                  src={cert.image}
                  width={140}
                  height={48}
                  alt={cert.name}
                  className="h-12 w-auto object-contain"
                  quality={100}
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-16">
          <div className="text-center max-w-2xl">
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Ready to transform your digital presence?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Join 200+ businesses accelerating their growth with our proven framework
            </p>
            <Button className="px-8 py-6 text-base font-medium" asChild>
              <Link href="/get-started">
                Get Your Free Strategy Session
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}