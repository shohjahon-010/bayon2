"use client"

import { useState } from "react"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, ShoppingCart, Heart } from "lucide-react"

interface Book {
  id: number
  title: string
  author: string
  genre: string
  price: number
  rating: number
  image: string
  description: string
  fullDescription: string
  isbn: string
  pages: number
  publisher: string
  publicationDate: string
  reviews: Array<{ author: string; rating: number; comment: string }>
}

export function BookDetail({ book }: { book: Book }) {
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem({
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      quantity,
      image: book.image,
    })
    setQuantity(1)
  }

  return (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Book Image */}
          <div className="flex justify-center">
            <img
              src={book.image || "/placeholder.svg"}
              alt={book.title}
              className="w-full max-w-sm h-auto rounded-lg shadow-lg"
            />
          </div>

          {/* Book Info */}
          <div className="flex flex-col justify-start">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-3">
                {book.genre}
              </span>
              <h1 className="text-4xl font-bold text-foreground mb-2">{book.title}</h1>
              <p className="text-xl text-muted-foreground mb-4">by {book.author}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(book.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <span className="text-lg font-semibold">{book.rating}</span>
              <span className="text-muted-foreground">({book.reviews.length} reviews)</span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <p className="text-4xl font-bold text-primary mb-2">${book.price}</p>
              <p className="text-muted-foreground">Paperback • {book.pages} pages</p>
            </div>

            {/* Description */}
            <p className="text-foreground mb-8 leading-relaxed">{book.fullDescription}</p>

            {/* Quantity and Add to Cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-foreground hover:bg-muted"
                >
                  −
                </button>
                <span className="px-6 py-2 font-semibold">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 text-foreground hover:bg-muted">
                  +
                </button>
              </div>
              <Button size="lg" className="flex-1 gap-2" onClick={handleAddToCart}>
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={isWishlisted ? "bg-primary/10" : ""}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? "fill-destructive text-destructive" : ""}`} />
              </Button>
            </div>

            {/* Book Details */}
            <Card className="bg-muted/50 border-0">
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">ISBN</p>
                    <p className="font-semibold">{book.isbn}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Publisher</p>
                    <p className="font-semibold">{book.publisher}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Publication Date</p>
                    <p className="font-semibold">{book.publicationDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Pages</p>
                    <p className="font-semibold">{book.pages}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="border-t border-border pt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Customer Reviews</h2>
          <div className="space-y-4">
            {book.reviews.map((review, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{review.author}</CardTitle>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
