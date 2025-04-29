import { Gem, Shield, Zap, CircleDashed } from "lucide-react"

export function ValuesSection() {
  const values = [
    {
      name: "Craftsmanship",
      description: "We obsess over details and take pride in work that stands the test of time.",
      icon: <Gem className="h-6 w-6" />
    },
    {
      name: "Integrity",
      description: "We do what's right, not what's easy. Honest communication is our default.",
      icon: <Shield className="h-6 w-6" />
    },
    {
      name: "Innovation",
      description: "We challenge assumptions and embrace emerging technologies that create real value.",
      icon: <Zap className="h-6 w-6" />
    },
    {
      name: "Continuous Growth",
      description: "We invest in learning and push ourselves beyond comfort zones daily.",
      icon: <CircleDashed className="h-6 w-6" />
    }
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-primary" />
            <span className="text-sm font-medium tracking-wider text-primary uppercase">Our Values</span>
          </div>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">
            The Principles That <span className="text-primary">Guide Us</span>
          </h2>
        </div>
        <div className="mt-16 grid md:grid-cols-2 gap-12">
          <div className="space-y-12">
            {values.slice(0, 2).map((value, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{value.name}</h3>
                  <p className="mt-2 text-muted-foreground">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-12">
            {values.slice(2, 4).map((value, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{value.name}</h3>
                  <p className="mt-2 text-muted-foreground">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}