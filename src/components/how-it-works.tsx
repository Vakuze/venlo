import { Search, SlidersHorizontal, CreditCard, PartyPopper } from "lucide-react"

const steps = [
  {
    step: "01",
    title: "Search venues",
    description: "Browse thousands of unique spaces filtered by location, size, amenities, and event type.",
    icon: Search,
  },
  {
    step: "02",
    title: "Compare spaces",
    description: "View photos, read reviews, check availability, and compare pricing across multiple venues.",
    icon: SlidersHorizontal,
  },
  {
    step: "03",
    title: "Book securely",
    description: "Reserve your space with our secure payment system. Your booking is protected.",
    icon: CreditCard,
  },
  {
    step: "04",
    title: "Host your event",
    description: "Show up, set up, and create unforgettable memories in your perfect venue.",
    icon: PartyPopper,
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            How Venlo works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            From discovery to celebration, we make venue booking simple
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.step}
                className="relative flex flex-col items-center text-center bg-#452dfa"
              >
                {/* Connector Line (hidden on last item) */}
                {index < steps.length - 1 && (
                  <div className="absolute top-10 left-1/2 hidden h-0.5 w-full bg-border lg:block" />
                )}
                
                {/* Step Number & Icon */}
                <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl bg-foreground text-background shadow-lg">
                  <Icon className="h-8 w-8" />
                </div>
                
                {/* Step Badge */}
                <span className="mt-4 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                  Step {item.step}
                </span>
                
                {/* Title */}
                <h3 className="mt-2 text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                
                {/* Description */}
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-xs">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
