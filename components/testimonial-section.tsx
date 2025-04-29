import Image from "next/image"
import { Star, Quote } from "lucide-react"

export function TestimonialSection() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "CEO, FashionHub",
      quote: "Our e-commerce revenue grew 150% in just two months after WebX's redesign. Their strategic approach to UX and conversion optimization was game-changing.",
      stats: "₹2.8Cr+ in Q1 revenue",
      rating: 5
    },
    {
      name: "Rahul Mehta",
      role: "Founder, TechStart",
      quote: "WebX delivered our React application 4 weeks ahead of schedule. Their technical expertise and agile process were instrumental to our launch success.",
      stats: "40% faster onboarding",
      rating: 5
    },
    {
      name: "Ananya Patel",
      role: "Marketing Director, GrowthCo",
      quote: "70% of our qualified leads now come through our WebX-optimized website. Their conversion-focused design exceeded all our expectations.",
      stats: "214% ROI in 6 months",
      rating: 5
    },
    {
      name: "Vikram Singh",
      role: "Owner, LocalBiz",
      quote: "We saw a 35% increase in conversions immediately after launch. WebX's local SEO expertise also tripled our foot traffic from online searches.",
      stats: "₹18L/mo average revenue",
      rating: 5
    }
  ]

  return (
    <section className="w-full py-16 md:py-28 lg:py-32 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary dark:text-primary-foreground mb-6">
            <Quote className="h-4 w-4 mr-2" />
            Trusted by Industry Leaders
          </div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
            Proven Results, Exceptional Experiences
          </h2>
          <p className="max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            Join 200+ businesses that have transformed their digital presence with our solutions
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="relative group p-8 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 shadow-sm hover:shadow-md transition-all"
            >
              <div className="absolute top-0 right-8 -translate-y-3 bg-white dark:bg-gray-900 px-3 py-1 rounded-full text-xs font-medium text-primary dark:text-primary-foreground border border-gray-200 dark:border-gray-800 shadow-sm">
                {testimonial.stats}
              </div>
              <div className="flex flex-col space-y-6">
                <div className="flex gap-1 text-amber-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-primary/20">
                    <Image
                      src={`/avatars/avatar-${index+1}.jpg`}
                      width={48}
                      height={48}
                      alt={testimonial.name}
                      className="object-cover bg-gray-100 dark:bg-gray-800"
                    />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center rounded-full bg-primary/5 dark:bg-primary/20 px-6 py-3 text-sm font-medium text-primary dark:text-primary-foreground border border-primary/20 dark:border-primary/30 shadow-sm">
            <Star className="h-4 w-4 mr-2 fill-current text-primary/80 dark:text-primary-foreground/80" />
            Rated 4.9/5 across 200+ client projects
          </div>
        </div>
      </div>
    </section>
  )
}