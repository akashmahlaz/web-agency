"use client"
import React from "react"
import { ArrowRight, CheckCircle, Clock, LayoutGrid, Shield, Zap } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function ImprovedOffersSection() {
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
  ]

  return (
    <section className="w-full py-16 md:py-28 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950" id="offers">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center justify-center space-y-6 text-center mb-16">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary dark:text-primary-foreground transition-all hover:bg-primary/20 dark:hover:bg-primary/30">
            <Zap className="h-4 w-4 mr-2" />
            Special Offers & Packages
          </div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
            Transform Your Online Presence
          </h2>
          <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-400 md:text-xl">
            Strategic solutions designed to elevate your digital impact and drive measurable results
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8">
          {/* Featured Offer */}
          {offers
            .filter((offer) => offer.highlight)
            .map((offer) => (
              <Card 
                key={offer.id} 
                className="relative overflow-hidden border-0 bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/20 shadow-xl group hover:shadow-2xl transition-all"
              >
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-6 py-2 text-sm font-medium transform translate-x-8 translate-y-4 rotate-45 w-48 text-center clip-path-ribbon">
                  Most Popular
                </div>
                <CardHeader className="pb-6 pt-12">
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="rounded-2xl bg-primary/10 dark:bg-primary/20 p-4 shadow-inner">
                      <offer.icon className="h-8 w-8 text-primary dark:text-primary-foreground" />
                    </div>
                    <div className="space-y-2">
                      <CardTitle className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                        {offer.title}
                      </CardTitle>
                      <CardDescription className="text-lg text-slate-600 dark:text-slate-400">
                        {offer.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pb-8">
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {offer.features.map((feature, index) => (
                      <li 
                        key={index} 
                        className="flex items-start gap-3 p-4 bg-white/50 dark:bg-slate-800/50 rounded-xl backdrop-blur-sm"
                      >
                        <CheckCircle className="mt-0.5 h-6 w-6 text-primary dark:text-primary-foreground shrink-0" />
                        <span className="text-base text-slate-700 dark:text-slate-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="w-full text-base h-14 rounded-xl bg-primary hover:bg-primary/90 dark:hover:bg-primary/80 transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-primary/30 dark:hover:shadow-primary/20"
                    size="lg" 
                    asChild
                  >
                    <Link href={offer.link}>
                      {offer.cta}
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}

          {/* Secondary Offers */}
          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-3">
            {offers
              .filter((offer) => !offer.highlight)
              .map((offer) => (
                <Card 
                  key={offer.id} 
                  className="flex flex-col h-full border-0 bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl dark:hover:shadow-slate-700/30 transition-all group hover:-translate-y-2"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-4">
                      <div className="rounded-xl bg-primary/10 dark:bg-primary/20 p-3 shadow-inner">
                        <offer.icon className="h-6 w-6 text-primary dark:text-primary-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                          {offer.title}
                        </CardTitle>
                        <CardDescription className="text-slate-600 dark:text-slate-400">
                          {offer.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 pb-6">
                    <ul className="space-y-3">
                      {offer.features.map((feature, index) => (
                        <li 
                          key={index} 
                          className="flex items-start gap-3 p-3 bg-slate-50/50 dark:bg-slate-700/30 rounded-lg"
                        >
                          <CheckCircle className="mt-0.5 h-5 w-5 text-primary dark:text-primary-foreground shrink-0" />
                          <span className="text-sm text-slate-700 dark:text-slate-300">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full h-12 rounded-lg bg-white dark:bg-slate-700 text-primary dark:text-primary-foreground hover:bg-primary/10 dark:hover:bg-primary/20 border border-primary/20 dark:border-primary/30 hover:border-primary/30 dark:hover:border-primary/40 shadow-sm"
                      variant="outline" 
                      asChild
                    >
                      <Link href={offer.link}>
                        {offer.cta}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        .clip-path-ribbon {
          clip-path: polygon(100% 0, 100% 50%, 100% 100%, 0 100%, 20% 50%, 0 0);
        }
      `}</style>
    </section>
  )
}