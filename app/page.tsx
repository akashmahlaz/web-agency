import Link from "next/link"
import { Code } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FeatureSection } from "@/components/feature-section"
import { PremiumCTASection } from "@/components/cta-section"
import { StickyBanner } from "@/components/sticky-banner"
import { EnhancedHeroSection } from "@/components/enhanced-hero-section"
import { ImprovedOffersSection } from "@/components/improved-offers-section"
import { EnhancedTestimonialSection } from "@/components/enhanced-testimonial-section"
import { StickyCTA } from "@/components/sticky-cta"
import { ThemeToggle } from "@/components/ui/theme-toggle"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <StickyBanner />
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6 mx-auto">
          <div className="flex items-center gap-3">
            <Code className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold tracking-tight">WebX</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/services" className="text-sm font-medium hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="/pages/pricing" className="text-sm font-medium hover:text-primary transition-colors">
              Pricing
            </Link>
            <Link href="/pages/case-studies" className="text-sm font-medium hover:text-primary transition-colors">
              Case Studies
            </Link>
            <Link href="/pages/about-us" className="text-sm font-medium hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/pages/contact" className="text-sm font-medium hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/auth/signin">
              <Button variant="outline" size="sm" className="hidden sm:flex">
                Client Portal
              </Button>
            </Link>
            <Link href="/start-project">
              <Button size="sm" className="hidden sm:flex">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <EnhancedHeroSection />
        <ImprovedOffersSection />
        <FeatureSection />
        <EnhancedTestimonialSection />
        <PremiumCTASection/>
        <StickyCTA />
      </main>

      <footer className="border-t bg-muted/50">
        <div className="container px-4 md:px-6 py-16 mx-auto">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:grid-cols-5">
            <div className="space-y-6 md:col-span-2">
              <div className="flex items-center gap-3">
                <Code className="h-7 w-7 text-primary" />
                <span className="text-2xl font-bold tracking-tight">WebX</span>
              </div>
              <p className="text-muted-foreground max-w-md">
                We transform ideas into high-performance digital experiences. From concept to launch in 30 days or less.
              </p>
              <div className="flex gap-4 pt-2">
                {['Twitter', 'LinkedIn', 'GitHub', 'Dribbble'].map((social) => (
                  <Link 
                    key={social} 
                    href={social.toLowerCase().replace(/\s+/g, '-')}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={social}
                  >
                    <span className="sr-only">{social}</span>
                    <div className="h-6 w-6 bg-muted rounded-full"></div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Solutions</h4>
              <ul className="space-y-3">
                {['Web Development', 'E-commerce', 'Mobile Apps', 'Enterprise SaaS'].map((item) => (
                  <li key={item}>
                    <Link 
                      href={item.toLowerCase().replace(/\s+/g, '-')}
                      className="text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-4"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Company</h4>
              <ul className="space-y-3">
                {['About Us', 'Case Studies', 'Careers', 'Contact'].map((item) => (
                  <li key={item}>
                    <Link 
                      href={item.toLowerCase().replace(/\s+/g, '-')}
                      className="text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-4"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Resources</h4>
              <ul className="space-y-3">
                {['Blog', 'Documentation', 'Guides', 'Help Center'].map((item) => (
                  <li key={item}>
                    <Link 
                      href={item.toLowerCase().replace(/\s+/g, '-')}
                      className="text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-4"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} WebX. All rights reserved.
              </p>
              <div className="flex gap-6">
                <Link href="/Privacy-Policy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/Terms-of-Service" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </Link>
                <Link href="/Cookie-Policy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}