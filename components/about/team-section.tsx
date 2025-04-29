import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "../ui/button"

export function TeamSection() {
  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "CEO & Co-Founder",
      bio: "Full-stack developer turned entrepreneur. Leads company vision and strategic partnerships.",
      avatar: "/team/alex.jpg",
      initials: "AJ"
    },
    {
      name: "Sarah Chen",
      role: "Creative Director",
      bio: "Design thinking advocate with 12 years of UX experience across Fortune 500 companies.",
      avatar: "/team/sarah.jpg",
      initials: "SC"
    },
    {
      name: "Miguel Rodriguez",
      role: "CTO",
      bio: "Cloud architecture specialist focused on scalable, secure systems.",
      avatar: "/team/miguel.jpg",
      initials: "MR"
    },
    {
      name: "Priya Patel",
      role: "Head of Product",
      bio: "Bridges business objectives with technical execution through agile methodologies.",
      avatar: "/team/priya.jpg",
      initials: "PP"
    }
  ]

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-primary" />
            <span className="text-sm font-medium tracking-wider text-primary uppercase">Our Team</span>
          </div>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">
            The <span className="text-primary">Brilliant Minds</span> Behind Your Success
          </h2>
          <p className="mt-6 text-xl text-muted-foreground max-w-3xl mx-auto">
            We're a diverse collective of thinkers, makers, and problem-solvers united by our passion for digital excellence.
          </p>
        </div>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="items-center">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback>{member.initials}</AvatarFallback>
                </Avatar>
                <h3 className="mt-6 text-xl font-bold text-center">{member.name}</h3>
                <p className="text-primary text-center">{member.role}</p>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                {member.bio}
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground">
            ...and 50+ other specialists across engineering, design, and product management.
          </p>
          <Button variant="outline" className="mt-6">
            View Open Positions
          </Button>
        </div>
      </div>
    </section>
  )
}