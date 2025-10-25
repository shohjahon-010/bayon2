"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Star, ShoppingCart } from "lucide-react"
import { useCart } from "@/lib/cart-context"

const FEATURED_BOOKS = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    price: 12.99,
    rating: 4.5,
    image: "/great-gatsby-book-cover.png",
    badge: "Bestseller",
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    price: 14.99,
    rating: 4.8,
    image: "/to-kill-a-mockingbird-cover.png",
    badge: "Award Winner",
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    price: 13.99,
    rating: 4.6,
    image: "/1984-book-cover.png",
    badge: "Classic",
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    price: 11.99,
    rating: 4.7,
    image: "/pride-and-prejudice-cover.png",
    badge: "Timeless",
  },
]

export function FeaturedBooks() {
  const { addToCart } = useCart()

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber-600 font-semibold mb-2">Featured Selection</p>
          <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Our Bestsellers</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked books that our readers love the most
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_BOOKS.map((book) => (
            <Card key={book.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <CardHeader className="pb-3 relative">
                <div className="relative mb-4 overflow-hidden rounded-lg">
                  <img
                    src={book.image || "/placeholder.svg"}
                    alt={book.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {book.badge}
                  </div>
                </div>
                <CardTitle className="text-lg line-clamp-2 group-hover:text-amber-600 transition-colors">
                  {book.title}
                </CardTitle>
                <CardDescription className="text-sm">{book.author}</CardDescription>
              </CardHeader>
              <CardContent className="pb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(book.rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">({book.rating})</span>
                </div>
              </CardContent>
              <CardFooter className="flex items-center justify-between pt-3 border-t">
                <span className="text-xl font-bold text-amber-600">${book.price}</span>
                <Button
                  size="sm"
                  className="bg-amber-600 hover:bg-amber-700"
                  onClick={() => addToCart({ id: book.id, title: book.title, price: book.price, image: book.image })}
                >
                  <ShoppingCart className="w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/books">
            <Button size="lg" variant="outline" className="border-amber-200 hover:bg-amber-50 bg-transparent">
              View All Books
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
