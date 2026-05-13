"use client"

import Image from "next/image"
import Link from "next/link"
import { Send, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

const footerLinks = {
  company: [
    { label: "About us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Blog", href: "#" },
  ],
  discover: [
    { label: "Browse venues", href: "#" },
    { label: "Categories", href: "#" },
    { label: "Popular cities", href: "#" },
    { label: "Trending spaces", href: "#" },
  ],
  hosting: [
    { label: "List your space", href: "#" },
    { label: "Host resources", href: "#" },
    { label: "Community", href: "#" },
    { label: "Responsible hosting", href: "#" },
  ],
  support: [
    { label: "Help center", href: "#" },
    { label: "Safety info", href: "#" },
    { label: "Cancellation options", href: "#" },
    { label: "Contact us", href: "#" },
  ],
}

const socialLinks = [
  { label: "Instagram", href: "#", icon: Globe },
  { label: "Twitter", href: "#", icon: Globe },
  { label: "Facebook", href: "#", icon: Globe },
  { label: "LinkedIn", href: "#", icon: Globe },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter Section */}
      <div className="border-b border-background/10">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div>
              <h3 className="text-xl font-semibold">Stay in the loop</h3>
              <p className="mt-1 text-background/70">
                Get the latest venues, tips, and exclusive offers delivered to your inbox.
              </p>
            </div>
            <div className="flex w-full max-w-md gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-lg bg-background/10 px-4 py-3 text-sm text-background placeholder:text-background/50 focus:outline-none focus:ring-2 focus:ring-background/30"
              />
              <Button className="bg-background text-foreground hover:bg-background/90">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
          {/* Logo & Social */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Image
              src="/images/venlo-logo.png"
              alt="Venlo"
              width={100}
              height={40}
              className="h-8 w-auto brightness-0 invert"
            />
            <p className="mt-4 text-sm text-background/70 max-w-xs">
              Find the space. Make it happen. Discover unique venues for every occasion.
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 transition-colors hover:bg-background/20"
                    aria-label={social.label}
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold">Company</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Discover */}
          <div>
            <h4 className="font-semibold">Discover</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.discover.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hosting */}
          <div>
            <h4 className="font-semibold">Hosting</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.hosting.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold">Support</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-background/50">
              © 2026 Venlo. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-sm text-background/50 hover:text-background">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-background/50 hover:text-background">
                Terms of Service
              </Link>
              <Link href="#" className="text-sm text-background/50 hover:text-background">
                Cookie Settings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
