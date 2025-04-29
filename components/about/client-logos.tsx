export function ClientLogos() {
    const clients = [
      { name: "Acme Corp", logo: "/clients/acme.svg" },
      { name: "Stark Industries", logo: "/clients/stark.svg" },
      { name: "Wayne Enterprises", logo: "/clients/wayne.svg" },
      { name: "Umbrella Corp", logo: "/clients/umbrella.svg" },
      { name: "Cyberdyne", logo: "/clients/cyberdyne.svg" }
    ]
  
    return (
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-medium tracking-wider text-muted-foreground uppercase">
              Trusted by innovative companies worldwide
            </p>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-x-12 gap-y-8">
            {clients.map((client, index) => (
              <div key={index} className="flex items-center justify-center h-12 grayscale hover:grayscale-0 transition-all">
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-full max-w-[120px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }