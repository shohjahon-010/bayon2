import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Sparkles, Zap, Heart } from "lucide-react"

const CATEGORIES = [
  {
    name: "Fiction",
    icon: BookOpen,
    description: "Immerse yourself in captivating stories",
    color: "bg-blue-100",
    textColor: "text-blue-600",
  },
  {
    name: "Science Fiction",
    icon: Zap,
    description: "Explore futuristic worlds and ideas",
    color: "bg-purple-100",
    textColor: "text-purple-600",
  },
  {
    name: "Romance",
    icon: Heart,
    description: "Discover tales of love and passion",
    color: "bg-pink-100",
    textColor: "text-pink-600",
  },
  {
    name: "Fantasy",
    icon: Sparkles,
    description: "Enter magical realms and adventures",
    color: "bg-amber-100",
    textColor: "text-amber-600",
  },
]

export function CategoriesSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber-600 font-semibold mb-2">Browse by Category</p>
          <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Find Your Genre</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category) => {
            const Icon = category.icon
            return (
              <Link key={category.name} href={`/books?genre=${category.name}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer group">
                  <CardContent className="p-6 flex flex-col items-center text-center h-full justify-center">
                    <div
                      className={`${category.color} p-4 rounded-full mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className={`w-8 h-8 ${category.textColor}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-amber-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
