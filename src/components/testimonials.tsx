import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Wedding Planner",
    avatar: "SM",
    rating: 5,
    text: "Venlo transformed how I find venues for my clients. The search filters are incredibly detailed, and I&apos;ve discovered hidden gems I never knew existed. My go-to platform now.",
  },
  {
    name: "Marcus Chen",
    role: "Venue Owner",
    avatar: "MC",
    rating: 5,
    text: "Since listing my rooftop space on Venlo, I&apos;ve had consistent bookings every month. The platform is easy to use, and I love that it&apos;s completely free. Highly recommend for venue owners.",
  },
  {
    name: "Emily Rodriguez",
    role: "Event Coordinator",
    avatar: "ER",
    rating: 5,
    text: "I planned my company&apos;s annual retreat entirely through Venlo. Found the perfect corporate venue, compared options, and booked in under an hour. The process was seamless.",
  },
]

export function Testimonials() {
  return (
    <section className="bg-secondary/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Loved by event planners and venue owners
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our community has to say about their Venlo experience
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="relative rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:shadow-md"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 h-8 w-8 text-border" />
              
              {/* Rating */}
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-foreground text-foreground" />
                ))}
              </div>

              {/* Text */}
              <p className="mt-6 text-muted-foreground leading-relaxed">
                {testimonial.text}
              </p>

              {/* Author */}
              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
