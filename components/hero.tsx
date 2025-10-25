import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
          Discover Your Next Great Read
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Explore thousands of books across all genres. Find bestsellers, classics, and hidden gems all in one place.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/books">
            <Button size="lg" className="w-full sm:w-auto">
              Browse Books
            </Button>
          </Link>
          <Link href="/about">
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              Learn More
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
