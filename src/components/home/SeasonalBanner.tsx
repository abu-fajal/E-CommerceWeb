import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function SeasonalBanner() {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 text-white mb-8 lg:mb-0">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Summer Sale</h2>
            <p className="text-xl mb-6 opacity-90">Up to 70% off on selected items. Limited time offer!</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/sale">
                <Button size="lg" variant="secondary" className="text-lg px-8">
                  Shop Sale
                </Button>
              </Link>
              <Link href="/products">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
                >
                  Browse All
                </Button>
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="relative h-64 lg:h-80">
              <Image
                src="/placeholder.svg?height=400&width=600&text=Summer+Sale"
                alt="Summer Sale"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
