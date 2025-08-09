import HeroBanner from "@/components/home/HeroBanner"
import FeaturedCategories from "@/components/home/FeaturedCategories"
import TrendingProducts from "@/components/home/TrendingProducts"
import SeasonalBanner from "@/components/home/SeasonalBanner"
import TestimonialsSlider from "@/components/home/TestimonialsSlider"
import NewsletterSection from "@/components/home/NewsletterSection"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroBanner />
      <FeaturedCategories />
      <TrendingProducts />
      <SeasonalBanner />
      <TestimonialsSlider />
      <NewsletterSection />
    </div>
  )
}
