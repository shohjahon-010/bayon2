import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function PremiumHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-white to-amber-50">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-amber-600 font-semibold text-lg">Welcome to Bayon</p>
              <h1 className="text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
                Discover Stories That Transform
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed text-balance">
                Explore a curated collection of books that inspire, educate, and entertain. From timeless classics to
                contemporary bestsellers, find your next favorite read.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/books">
                <Button size="lg" className="group bg-amber-600 hover:bg-amber-700 text-white">
                  Browse Collection
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-amber-200 hover:bg-amber-50 bg-transparent">
                  Learn Our Story
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-amber-100">
              <div>
                <p className="text-3xl font-bold text-amber-600">10K+</p>
                <p className="text-sm text-muted-foreground">Books Available</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-amber-600">50K+</p>
                <p className="text-sm text-muted-foreground">Happy Readers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-amber-600">100+</p>
                <p className="text-sm text-muted-foreground">Authors</p>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="relative h-96 lg:h-full">
            <img
              src="/stack-of-beautiful-books-on-wooden-shelf.jpg"
              alt="Books collection"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
