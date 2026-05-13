import { DollarSign, Calendar, Shield, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  {
    title: "Earn extra income",
    description: "Turn your unused space into a revenue stream",
    icon: DollarSign,
  },
  {
    title: "Flexible scheduling",
    description: "You control when your space is available",
    icon: Calendar,
  },
  {
    title: "Protected bookings",
    description: "Our secure system handles payments and contracts",
    icon: Shield,
  },
  {
    title: "Grow your reach",
    description: "Get discovered by thousands of event planners",
    icon: TrendingUp,
  },
]

export function HostSection() {
  return (
    <section id="list" className="bg-secondary/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80"
                alt="Beautiful venue space"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Stats Card */}
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-card border border-border p-6 shadow-xl hidden sm:block">
              <div className="text-3xl font-bold text-foreground">10k+</div>
              <p className="text-sm text-muted-foreground">Venue owners earning with Venlo</p>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Turn your space into a venue
            </h2>
            
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Have an amazing space? List it on Venlo and start earning. Whether it&apos;s a rooftop, gallery, studio, or backyard — there&apos;s someone looking for exactly what you have.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => {
                const Icon = benefit.icon
                return (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-foreground text-background">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-10">
              <Button size="lg">
                Start hosting on Venlo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
