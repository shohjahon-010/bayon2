import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { BookDetail } from "@/components/book-detail"
import { RelatedBooks } from "@/components/related-books"

// Sample book data - in a real app, this would come from a database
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
    fullDescription:
      "The Great Gatsby is a novel of the Jazz Age that has been acclaimed by generations of readers. The story of the mysteriously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan is a tale of America in the 1920s that resonates with themes of wealth, love, and the American Dream.",
    isbn: "978-0743273565",
    pages: 180,
    publisher: "Scribner",
    publicationDate: "1925",
    reviews: [
      { author: "John D.", rating: 5, comment: "A masterpiece of American literature." },
      { author: "Sarah M.", rating: 4, comment: "Beautifully written, though a bit slow at times." },
    ],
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
    fullDescription:
      "To Kill a Mockingbird is a gripping tale of racial injustice and childhood innocence in the American South. Through the eyes of young Scout Finch, we witness her father's courageous defense of a Black man falsely accused of a crime.",
    isbn: "978-0061120084",
    pages: 324,
    publisher: "J.B. Lippincott",
    publicationDate: "1960",
    reviews: [
      { author: "Emma L.", rating: 5, comment: "Powerful and moving. A must-read." },
      { author: "Michael R.", rating: 5, comment: "One of the greatest novels ever written." },
    ],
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
    fullDescription:
      "1984 is a dystopian novel set in a totalitarian state where the government controls every aspect of life. Through the protagonist Winston Smith, we explore themes of surveillance, propaganda, and the struggle for individual freedom.",
    isbn: "978-0451524935",
    pages: 328,
    publisher: "Signet Classics",
    publicationDate: "1949",
    reviews: [
      { author: "Alex T.", rating: 5, comment: "Chillingly relevant to modern times." },
      { author: "Lisa K.", rating: 4, comment: "Dense but incredibly thought-provoking." },
    ],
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
    fullDescription:
      "Pride and Prejudice is a romantic novel of manners and social commentary. Elizabeth Bennet's witty observations and her relationship with the proud Mr. Darcy form the heart of this timeless love story.",
    isbn: "978-0141439518",
    pages: 432,
    publisher: "Penguin Classics",
    publicationDate: "1813",
    reviews: [
      { author: "Catherine B.", rating: 5, comment: "Austen's wit is unmatched." },
      { author: "James H.", rating: 4, comment: "A delightful read with great characters." },
    ],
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
    fullDescription:
      "The Catcher in the Rye is a coming-of-age novel narrated by Holden Caulfield, a teenager struggling with alienation and depression in post-war America. His journey through New York City is both humorous and deeply moving.",
    isbn: "978-0316769174",
    pages: 277,
    publisher: "Little, Brown",
    publicationDate: "1951",
    reviews: [
      { author: "David P.", rating: 4, comment: "A classic exploration of teenage angst." },
      { author: "Rachel S.", rating: 4, comment: "Holden's voice is unforgettable." },
    ],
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
    fullDescription:
      "Brave New World is a dystopian novel set in a futuristic society where happiness is engineered through drugs and conditioning. Huxley explores themes of freedom, individuality, and the cost of stability.",
    isbn: "978-0060085345",
    pages: 311,
    publisher: "Harper Perennial",
    publicationDate: "1932",
    reviews: [
      { author: "Thomas W.", rating: 5, comment: "Visionary and deeply unsettling." },
      { author: "Nina G.", rating: 4, comment: "A fascinating look at a controlled society." },
    ],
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
    fullDescription:
      "The Hobbit is an epic fantasy adventure following Bilbo Baggins on an unexpected journey with a group of dwarves. This prequel to The Lord of the Rings is filled with adventure, magic, and unforgettable characters.",
    isbn: "978-0547928227",
    pages: 310,
    publisher: "Houghton Mifflin Harcourt",
    publicationDate: "1937",
    reviews: [
      { author: "Oliver T.", rating: 5, comment: "A perfect adventure story for all ages." },
      { author: "Sophie M.", rating: 5, comment: "Tolkien's world-building is extraordinary." },
    ],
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
    fullDescription:
      "Dune is a science fiction epic set on the desert planet Arrakis. Frank Herbert weaves together politics, religion, ecology, and technology in this complex and immersive world.",
    isbn: "978-0441172719",
    pages: 688,
    publisher: "Ace",
    publicationDate: "1965",
    reviews: [
      { author: "Marcus L.", rating: 5, comment: "An absolute masterpiece of sci-fi." },
      { author: "Elena V.", rating: 5, comment: "Complex, epic, and utterly captivating." },
    ],
  },
]

export default function BookDetailPage({ params }: { params: { id: string } }) {
  const book = BOOKS.find((b) => b.id === Number.parseInt(params.id))

  if (!book) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <BookDetail book={book} />
      <RelatedBooks currentBookId={book.id} currentGenre={book.genre} />
    </main>
  )
}
