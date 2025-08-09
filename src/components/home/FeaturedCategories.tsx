import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    id: 1,
    name: "Electronics",
    image: "/placeholder.svg?height=300&width=400&text=Electronics",
    href: "/categories/electronics",
    description: "Latest gadgets and tech",
  },
  {
    id: 2,
    name: "Fashion",
    image: "/placeholder.svg?height=300&width=400&text=Fashion",
    href: "/categories/clothing",
    description: "Trendy clothing & accessories",
  },
  {
    id: 3,
    name: "Home & Garden",
    image: "/placeholder.svg?height=300&width=400&text=Home+Garden",
    href: "/categories/home-garden",
    description: "Transform your living space",
  },
  {
    id: 4,
    name: "Sports",
    image: "/placeholder.svg?height=300&width=400&text=Sports",
    href: "/categories/sports",
    description: "Fitness & outdoor gear",
  },
]

export default function FeaturedCategories() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our wide range of products across different categories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={category.href}>
              <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-gray-600">{category.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
