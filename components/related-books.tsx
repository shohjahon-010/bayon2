"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

const BOOKS = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Fiction",
    price: 12.99,
    rating: 4.5,
    image: "/great-gatsby-book-cover.png",
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    price: 14.99,
    rating: 4.8,
    image: "/to-kill-a-mockingbird-cover.png",
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    price: 13.99,
    rating: 4.6,
    image: "/1984-book-cover.png",
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    price: 11.99,
    rating: 4.7,
    image: "/pride-and-prejudice-cover.png",
  },
  {
    id: 5,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    genre: "Fiction",
    price: 13.99,
    rating: 4.3,
    image: "/the-catcher-in-the-rye-book-cover.jpg",
  },
  {
    id: 6,
    title: "Brave New World",
    author: "Aldous Huxley",
    genre: "Dystopian",
    price: 14.99,
    rating: 4.4,
    image: "/brave-new-world-book-cover.jpg",
  },
  {
    id: 7,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    price: 15.99,
    rating: 4.9,
    image: "/hobbit-book-cover.png",
  },
  {
    id: 8,
    title: "Dune",
    author: "Frank Herbert",
    genre: "Science Fiction",
    price: 16.99,
    rating: 4.7,
    image: "/dune-book-cover.png",
  },
]

export function RelatedBooks({ currentBookId, currentGenre }: { currentBookId: number; currentGenre: string }) {
  const relatedBooks = BOOKS.filter((book) => book.id !== currentBookId && book.genre === currentGenre).slice(0, 4)

  if (relatedBooks.length === 0) {
    return null
  }

  return (
    <section className="py-16 px-4 bg-muted/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-foreground mb-8">Related Books</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedBooks.map((book) => (
            <Link key={book.id} href={`/books/${book.id}`}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="pb-3">
                  <img
                    src={book.image || "/placeholder.svg"}
                    alt={book.title}
                    className="w-full h-48 object-cover rounded-md mb-4"
                  />
                  <CardTitle className="text-lg line-clamp-2">{book.title}</CardTitle>
                  <CardDescription>{book.author}</CardDescription>
                </CardHeader>
                <CardContent className="pb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(book.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                        }`}
                      />
                    ))}
                    <span className="text-sm text-muted-foreground ml-1">({book.rating})</span>
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between pt-3 border-t">
                  <span className="text-lg font-bold text-primary">${book.price}</span>
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
