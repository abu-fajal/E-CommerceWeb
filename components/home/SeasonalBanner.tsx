import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function SeasonalBanner() {
  return (
    <section className="py-16 bg-gradient-to-r from-orange-400 to-red-500">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 text-white mb-8 lg:mb-0">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Summer Sale</h2>
            <p className="text-xl mb-6 text-orange-100">Up to 50% off on selected items. Limited time offer!</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/sale">
                <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                  Shop Sale
                </Button>
              </Link>
              <Link href="/products">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-orange-600 bg-transparent"
                >
                  Browse All
                </Button>
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="relative h-80 w-full">
              <Image src="/summer-sale-banner.png" alt="Summer Sale" fill className="object-cover rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
