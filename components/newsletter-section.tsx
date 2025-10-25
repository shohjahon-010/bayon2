"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Mail } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail("")
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-r from-amber-600 to-amber-700">
      <div className="max-w-2xl mx-auto text-center">
        <Mail className="w-12 h-12 text-white mx-auto mb-4" />
        <h2 className="text-4xl font-serif font-bold text-white mb-4">Stay Updated</h2>
        <p className="text-amber-100 mb-8 text-lg">
          Subscribe to our newsletter and get exclusive offers, new releases, and reading recommendations delivered to
          your inbox.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-white text-foreground placeholder:text-muted-foreground"
          />
          <Button type="submit" size="lg" className="bg-white text-amber-600 hover:bg-amber-50 font-semibold">
            Subscribe
          </Button>
        </form>

        {submitted && (
          <p className="text-white mt-4 text-sm">Thank you for subscribing! Check your email for a special offer.</p>
        )}
      </div>
    </section>
  )
}
