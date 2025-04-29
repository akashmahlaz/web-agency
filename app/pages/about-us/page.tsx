import Link from "next/link"
import { Code, Rocket, Users, Globe, Award, HeartHandshake } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TeamSection } from "@/components/about/team-section"
import { ValuesSection } from "@/components/about/values-section"
import { ClientLogos } from "@/components/about/client-logos"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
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
            <Link href="/pages/about" className="text-sm font-medium hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/pages/contact" className="text-sm font-medium hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-4">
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
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                We Build Digital Experiences That <span className="text-primary">Move Businesses Forward</span>
              </h1>
              <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
                WebX is a collective of passionate designers, developers, and strategists dedicated to creating digital solutions that drive real business results.
              </p>
              <div className="mt-10 flex gap-4 justify-center">
                <Link href="/start-project">
                  <Button size="lg">
                    Start Your Project
                  </Button>
                </Link>
                <Link href="/pages/case-studies">
                  <Button variant="outline" size="lg">
                    See Our Work
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/10 blur-3xl" />
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-4">
                <div className="h-px w-16 bg-primary" />
                <span className="text-sm font-medium tracking-wider text-primary uppercase">Our Journey</span>
              </div>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">
                From Garage Startup to Digital Innovation Powerhouse
              </h2>
              <div className="mt-12 grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <p className="text-lg text-muted-foreground">
                    Founded in 2015 by three university friends with a shared passion for technology, WebX began as a small web development shop in a converted garage.
                  </p>
                  <p className="text-lg text-muted-foreground">
                    What started with building simple websites for local businesses has evolved into crafting sophisticated digital platforms for startups and enterprises worldwide.
                  </p>
                </div>
                <div className="space-y-6">
                  <p className="text-lg text-muted-foreground">
                    Today, we're a team of 50+ specialists across 12 countries, united by our commitment to technical excellence and design innovation.
                  </p>
                  <p className="text-lg text-muted-foreground">
                    We've been privileged to work with over 300 clients, from ambitious startups to Fortune 500 companies, helping them transform their digital presence.
                  </p>
                </div>
              </div>
              <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: <Rocket className="h-8 w-8" />, value: "300+", label: "Projects Delivered" },
                  { icon: <Users className="h-8 w-8" />, value: "50+", label: "Team Members" },
                  { icon: <Globe className="h-8 w-8" />, value: "12", label: "Countries" },
                  { icon: <Award className="h-8 w-8" />, value: "27", label: "Industry Awards" }
                ].map((item, index) => (
                  <div key={index} className="p-6 bg-background rounded-xl border">
                    <div className="text-primary">{item.icon}</div>
                    <h3 className="mt-4 text-3xl font-bold">{item.value}</h3>
                    <p className="mt-2 text-muted-foreground">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Approach */}
        <section className="py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-4">
                <div className="h-px w-16 bg-primary" />
                <span className="text-sm font-medium tracking-wider text-primary uppercase">How We Work</span>
              </div>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">
                A Process Designed for <span className="text-primary">Your Success</span>
              </h2>
              <p className="mt-6 text-xl text-muted-foreground max-w-3xl mx-auto">
                We don't just build software—we solve business challenges through technology, design, and strategic thinking.
              </p>
            </div>
            <div className="mt-16 grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Discovery First",
                  description: "We invest time upfront to deeply understand your business, audience, and objectives before writing a single line of code.",
                  icon: <HeartHandshake className="h-8 w-8 text-primary" />
                },
                {
                  title: "Agile & Transparent",
                  description: "Our iterative process delivers working software fast, with regular checkpoints to ensure we're aligned with your vision.",
                  icon: <Code className="h-8 w-8 text-primary" />
                },
                {
                  title: "Future-Proof Solutions",
                  description: "We build with scalability in mind, ensuring your digital assets grow alongside your business needs.",
                  icon: <Rocket className="h-8 w-8 text-primary" />
                }
              ].map((item, index) => (
                <div key={index} className="p-8 bg-muted/50 rounded-xl">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10">
                    {item.icon}
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <TeamSection />

        {/* Our Values */}
        <ValuesSection />

        {/* Client Logos */}
        <ClientLogos />

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary/90 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Ready to Build Something Extraordinary?
              </h2>
              <p className="mt-6 text-xl text-white/90 max-w-3xl mx-auto">
                Whether you're a startup with a bold vision or an enterprise looking to innovate, we'd love to hear about your project.
              </p>
              <div className="mt-10 flex gap-4 justify-center">
                <Link href="/start-project">
                  <Button size="lg" variant="secondary">
                    Start Your Project
                  </Button>
                </Link>
                <Link href="/pages/contact">
                  <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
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
                    href={`https://${social.toLowerCase()}.com/webx`}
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
                      href={`/services/${item.toLowerCase().replace(/\s+/g, '-')}`}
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
                      href={`/pages/${item.toLowerCase().replace(/\s+/g, '-')}`}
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
                      href={`/resources/${item.toLowerCase().replace(/\s+/g, '-')}`}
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
                <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms-of-service" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </Link>
                <Link href="/cookie-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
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