"use client"

import { Search, MapPin, Calendar, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Tagline */}
          <p className="mb-4 text-sm font-medium tracking-wide text-muted-foreground uppercase">
            Find the space. Make it happen.
          </p>
          
          {/* Main Headline */}
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
            Book the perfect venue for any moment
          </h1>
          
          {/* Subtext */}
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
            Discover unique spaces for birthdays, weddings, corporate events, pop-ups, parties, workshops, photoshoots, and private functions.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mx-auto mt-10 max-w-4xl">
          <div className="rounded-2xl border border-border bg-card p-2 shadow-lg">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {/* Location */}
              <div className="flex items-center gap-3 rounded-xl bg-secondary/50 px-4 py-3 transition-colors hover:bg-secondary">
                <MapPin className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="block text-xs font-medium text-muted-foreground">Location</label>
                  <input
                    type="text"
                    placeholder="Where?"
                    className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
              </div>

              {/* Event Type */}
              <div className="flex items-center gap-3 rounded-xl bg-secondary/50 px-4 py-3 transition-colors hover:bg-secondary">
                <Search className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="block text-xs font-medium text-muted-foreground">Event Type</label>
                  <input
                    type="text"
                    placeholder="What kind?"
                    className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
              </div>

              {/* Date */}
              <div className="flex items-center gap-3 rounded-xl bg-secondary/50 px-4 py-3 transition-colors hover:bg-secondary">
                <Calendar className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="block text-xs font-medium text-muted-foreground">Date</label>
                  <input
                    type="text"
                    placeholder="When?"
                    className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
              </div>

              {/* Guests */}
              <div className="flex items-center gap-3 rounded-xl bg-secondary/50 px-4 py-3 transition-colors hover:bg-secondary">
                <Users className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="block text-xs font-medium text-muted-foreground">Guests</label>
                  <input
                    type="text"
                    placeholder="How many?"
                    className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="w-full sm:w-auto px-8 bg-[#452dfa] hover:bg-[#3b26d4] text-white">
            <Search className="mr-2 h-4 w-4" />
            Find a venue
          </Button>
          <Button variant="outline" size="lg" className="hover:text-black w-full sm:w-auto px-8 hover:bg-[#f0f0f0]">
            List your space
          </Button>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-3xl" />
      </div>
    </section>
  )
}
