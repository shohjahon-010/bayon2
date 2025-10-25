"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Star } from "lucide-react"

// Sample book data
const BOOKS = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Fiction",
    price: 12.99,
    rating: 4.5,
    image: "/great-gatsby-book-cover.png",
    description: "A classic American novel set in the Jazz Age.",
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    price: 14.99,
    rating: 4.8,
    image: "/to-kill-a-mockingbird-cover.png",
    description: "A gripping tale of racial injustice and childhood innocence.",
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    price: 13.99,
    rating: 4.6,
    image: "/1984-book-cover.png",
    description: "A dystopian novel about totalitarianism and surveillance.",
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    price: 11.99,
    rating: 4.7,
    image: "/pride-and-prejudice-cover.png",
    description: "A romantic novel of manners and social commentary.",
  },
  {
    id: 5,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    genre: "Fiction",
    price: 13.99,
    rating: 4.3,
    image: "/the-catcher-in-the-rye-book-cover.jpg",
    description: "A coming-of-age novel about teenage alienation.",
  },
  {
    id: 6,
    title: "Brave New World",
    author: "Aldous Huxley",
    genre: "Dystopian",
    price: 14.99,
    rating: 4.4,
    image: "/brave-new-world-book-cover.jpg",
    description: "A dystopian novel exploring a futuristic society.",
  },
  {
    id: 7,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    price: 15.99,
    rating: 4.9,
    image: "/hobbit-book-cover.png",
    description: "An epic fantasy adventure in Middle-earth.",
  },
  {
    id: 8,
    title: "Dune",
    author: "Frank Herbert",
    genre: "Science Fiction",
    price: 16.99,
    rating: 4.7,
    image: "/dune-book-cover.png",
    description: "A science fiction epic set on a desert planet.",
  },
]

const GENRES = ["All", "Fiction", "Dystopian", "Romance", "Fantasy", "Science Fiction"]

export function BooksCatalog() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("All")

  // Filter books based on search and genre
  const filteredBooks = useMemo(() => {
    return BOOKS.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesGenre = selectedGenre === "All" || book.genre === selectedGenre
      return matchesSearch && matchesGenre
    })
  }, [searchQuery, selectedGenre])

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-8">Browse Our Collection</h2>

          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search by title or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 py-6 text-base"
            />
          </div>

          {/* Genre Filters */}
          <div className="flex flex-wrap gap-2">
            {GENRES.map((genre) => (
              <Button
                key={genre}
                variant={selectedGenre === genre ? "default" : "outline"}
                onClick={() => setSelectedGenre(genre)}
                className="rounded-full"
              >
                {genre}
              </Button>
            ))}
          </div>
        </div>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <Link key={book.id} href={`/books/${book.id}`}>
                <Card className="flex flex-col hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardHeader className="pb-3">
                    <img
                      src={book.image || "/placeholder.svg"}
                      alt={book.title}
                      className="w-full h-48 object-cover rounded-md mb-4"
                    />
                    <CardTitle className="text-lg line-clamp-2">{book.title}</CardTitle>
                    <CardDescription>{book.author}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow pb-3">
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{book.description}</p>
                    <div className="flex items-center gap-1 mb-3">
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
                    <span className="text-xl font-bold text-primary">${book.price}</span>
                    <Button size="sm">View Details</Button>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">No books found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  )
}
