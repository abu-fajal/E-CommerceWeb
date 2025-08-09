import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function HeroBanner() {
  return (
    <section className="relative h-[600px] bg-gradient-to-r from-blue-600 to-purple-700 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/modern-shopping-hero.png"
          alt="Modern Shopping Experience"
          fill
          className="object-cover opacity-20"
        />
      </div>

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">Discover Amazing Products</h1>
          <p className="text-xl mb-8 text-blue-100">
            Shop the latest trends with unbeatable prices and fast, free shipping on orders over $50.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/products">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/sale">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
                View Sale Items
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-40 w-24 h-24 bg-purple-300/20 rounded-full blur-lg"></div>
    </section>
  )
}
