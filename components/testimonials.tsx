import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const TESTIMONIALS = [
  {
    name: "Sarah Johnson",
    role: "Book Lover",
    content:
      "Bayon has the best collection of books I've ever seen. The website is easy to navigate and the delivery is fast!",
    rating: 5,
    avatar: "/diverse-woman-avatar.png",
  },
  {
    name: "Michael Chen",
    role: "Student",
    content: "Great prices and excellent customer service. I found all the textbooks I needed for my courses.",
    rating: 5,
    avatar: "/man-avatar.png",
  },
  {
    name: "Emma Wilson",
    role: "Author",
    content:
      "As an author, I appreciate how Bayon promotes independent and established authors alike. Highly recommended!",
    rating: 5,
    avatar: "/woman-with-glasses-avatar.png",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber-600 font-semibold mb-2">What Our Customers Say</p>
          <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Loved by Readers</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
