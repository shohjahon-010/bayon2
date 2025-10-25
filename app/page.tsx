import { Header } from "@/components/header"
import { PremiumHero } from "@/components/premium-hero"
import { FeaturedBooks } from "@/components/featured-books"
import { CategoriesSection } from "@/components/categories-section"
import { Testimonials } from "@/components/testimonials"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <PremiumHero />
      <FeaturedBooks />
      <CategoriesSection />
      <Testimonials />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
