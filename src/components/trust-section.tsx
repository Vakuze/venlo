import { ShieldCheck, Lock, Eye, Star } from "lucide-react"

const features = [
  {
    title: "Verified spaces",
    description: "Every venue is reviewed and verified by our team to ensure quality and accuracy",
    icon: ShieldCheck,
  },
  {
    title: "Secure payments",
    description: "Your payment is protected until you&apos;ve successfully hosted your event",
    icon: Lock,
  },
  {
    title: "Transparent pricing",
    description: "No hidden fees. What you see is what you pay, with clear itemized costs",
    icon: Eye,
  },
  {
    title: "Reviews & ratings",
    description: "Real reviews from real customers help you make informed decisions",
    icon: Star,
  },
]

export function TrustSection() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Book with confidence
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We&apos;ve built trust and safety into every step of the booking experience
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="relative rounded-2xl border border-border bg-card p-8 text-center transition-all duration-300 hover:shadow-md hover:border-border/80"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
                  <Icon className="h-7 w-7 text-foreground" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
