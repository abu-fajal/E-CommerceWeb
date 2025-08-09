"use client"

import Link from "next/link"
import Image from "next/image"

const categories = [
  {
    name: "Electronics",
    href: "/categories/electronics",
    image: "/electronics-category.png",
    subcategories: ["Smartphones", "Laptops", "Headphones", "Cameras", "Gaming"],
  },
  {
    name: "Clothing",
    href: "/categories/clothing",
    image: "/fashion-category.png",
    subcategories: ["Men's Fashion", "Women's Fashion", "Shoes", "Accessories", "Activewear"],
  },
  {
    name: "Home & Garden",
    href: "/categories/home-garden",
    image: "/home-garden-category.png",
    subcategories: ["Furniture", "Decor", "Kitchen", "Garden", "Tools"],
  },
  {
    name: "Sports",
    href: "/categories/sports",
    image: "/sports-collage.png",
    subcategories: ["Fitness", "Outdoor", "Team Sports", "Water Sports", "Winter Sports"],
  },
]

export default function MegaMenu() {
  return (
    <div className="absolute top-full left-0 w-screen bg-white border-t shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-4 gap-8">
          {categories.map((category) => (
            <div key={category.name} className="space-y-4">
              <Link href={category.href} className="block">
                <div className="relative h-32 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-semibold text-lg text-gray-900 hover:text-blue-600">{category.name}</h3>
              </Link>
              <ul className="space-y-2">
                {category.subcategories.map((sub) => (
                  <li key={sub}>
                    <Link
                      href={`${category.href}?subcategory=${sub.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-gray-600 hover:text-gray-900 text-sm"
                    >
                      {sub}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
