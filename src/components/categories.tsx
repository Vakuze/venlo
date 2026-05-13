import { Heart, Cake, Briefcase, PartyPopper, Lightbulb, Camera, Store, UtensilsCrossed } from "lucide-react"

const categories = [
  {
    name: "Weddings",
    description: "Beautiful venues for your special day",
    icon: Heart,
    count: "2,400+ venues",
  },
  {
    name: "Birthdays",
    description: "Celebrate another year in style",
    icon: Cake,
    count: "1,800+ venues",
  },
  {
    name: "Corporate Events",
    description: "Professional spaces for business",
    icon: Briefcase,
    count: "3,200+ venues",
  },
  {
    name: "Parties",
    description: "From intimate to grand celebrations",
    icon: PartyPopper,
    count: "2,100+ venues",
  },
  {
    name: "Workshops",
    description: "Creative and learning spaces",
    icon: Lightbulb,
    count: "950+ venues",
  },
  {
    name: "Photoshoots",
    description: "Studios and unique backdrops",
    icon: Camera,
    count: "1,400+ venues",
  },
  {
    name: "Pop-ups",
    description: "Retail and experiential spaces",
    icon: Store,
    count: "680+ venues",
  },
  {
    name: "Private Dinners",
    description: "Intimate dining experiences",
    icon: UtensilsCrossed,
    count: "1,100+ venues",
  },
]

export function Categories() {
  return (
    <section className="bg-secondary/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Find the perfect space for every occasion
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse venues by event type and discover spaces tailored to your needs
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.name}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:border-foreground/20 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary transition-colors group-hover:bg-[#452dfa] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{category.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground hidden sm:block">
                    {category.description}
                  </p>
                  <p className="mt-2 text-xs font-medium text-accent">
                    {category.count}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
