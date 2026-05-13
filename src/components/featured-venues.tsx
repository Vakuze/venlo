"use client"

import { Heart, MapPin, Star, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

const venues = [
  {
    id: 1,
    name: "The Loft Gallery",
    location: "Brooklyn, NY",
    capacity: "Up to 150 guests",
    price: "$250/hr",
    rating: 4.9,
    reviews: 127,
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
  },
  {
    id: 2,
    name: "Skyline Rooftop",
    location: "Manhattan, NY",
    capacity: "Up to 200 guests",
    price: "$450/hr",
    rating: 4.8,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",
  },
  {
    id: 3,
    name: "Garden Pavilion",
    location: "Queens, NY",
    capacity: "Up to 100 guests",
    price: "$180/hr",
    rating: 4.9,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&q=80",
  },
  {
    id: 4,
    name: "Industrial Studio",
    location: "Williamsburg, NY",
    capacity: "Up to 80 guests",
    price: "$200/hr",
    rating: 4.7,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    id: 5,
    name: "Historic Ballroom",
    location: "Upper East Side, NY",
    capacity: "Up to 300 guests",
    price: "$800/hr",
    rating: 5.0,
    reviews: 42,
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
  },
  {
    id: 6,
    name: "Waterfront Terrace",
    location: "Jersey City, NJ",
    capacity: "Up to 120 guests",
    price: "$350/hr",
    rating: 4.8,
    reviews: 78,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  },
]

export function FeaturedVenues() {
  return (
    <section id="browse" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Featured Venues
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover handpicked spaces loved by our community
          </p>
        </div>

        {/* Venue Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {venues.map((venue) => (
            <article
              key={venue.id}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-lg hover:border-border/80"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Favorite Button */}
                <button
                  className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background"
                  aria-label="Add to favorites"
                >
                  <Heart className="h-4 w-4 text-foreground" />
                </button>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                      {venue.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{venue.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 fill-foreground text-foreground" />
                    <span className="font-medium text-foreground">{venue.rating}</span>
                    <span className="text-muted-foreground">({venue.reviews})</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="h-3.5 w-3.5" />
                    <span>{venue.capacity}</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground">
                    {venue.price}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg">
            View all venues
          </Button>
        </div>
      </div>
    </section>
  )
}
