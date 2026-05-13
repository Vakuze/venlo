import { Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  "Browse thousands of venues for free",
  "List your space at no cost",
  "No subscription or monthly fees",
  "Transparent pricing, no hidden costs",
  "Full access to all features",
  "Connect directly with venue owners",
]

export function FreeToUse() {
  return (
    <section id="why-venlo" className="bg-foreground text-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-background/10 px-4 py-2 text-sm font-medium">
              <Sparkles className="h-4 w-4" />
              <span>100% Free to use</span>
            </div>
            
            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-balance">
              Venue discovery should be simple and accessible
            </h2>
            
            <p className="mt-6 text-lg text-background/70 leading-relaxed">
              Venlo is free to use. No subscriptions, no paywall, just a simpler way to discover and list unique venues. We believe everyone should have access to amazing spaces.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-background/20">
                    <Check className="h-3 w-3" />
                  </div>
                  <span className="text-sm text-background/80">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" className="bg-background text-foreground hover:bg-background/90">
                Start exploring for free
              </Button>
              <Button size="lg" variant="outline" className="border-background/30 text-background hover:bg-background/10">
                List your space
              </Button>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-background/5 p-8 lg:p-12">
              <div className="h-full rounded-2xl bg-background/10 backdrop-blur flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl lg:text-8xl font-bold">$0</div>
                  <p className="mt-4 text-lg text-background/70">Forever free for everyone</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    <span className="rounded-full bg-background/20 px-3 py-1 text-xs">No credit card</span>
                    <span className="rounded-full bg-background/20 px-3 py-1 text-xs">No trial period</span>
                    <span className="rounded-full bg-background/20 px-3 py-1 text-xs">No catch</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
