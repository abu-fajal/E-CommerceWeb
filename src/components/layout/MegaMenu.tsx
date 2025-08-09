"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

export default function MegaMenu() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

  const menuItems = [
    {
      title: "Electronics",
      href: "/categories/electronics",
      submenu: [
        { title: "Smartphones", href: "/categories/electronics/smartphones" },
        { title: "Laptops", href: "/categories/electronics/laptops" },
        { title: "Headphones", href: "/categories/electronics/headphones" },
        { title: "Cameras", href: "/categories/electronics/cameras" },
      ],
    },
    {
      title: "Clothing",
      href: "/categories/clothing",
      submenu: [
        { title: "Men's Clothing", href: "/categories/clothing/mens" },
        { title: "Women's Clothing", href: "/categories/clothing/womens" },
        { title: "Shoes", href: "/categories/clothing/shoes" },
        { title: "Accessories", href: "/categories/clothing/accessories" },
      ],
    },
    {
      title: "Home & Garden",
      href: "/categories/home-garden",
      submenu: [
        { title: "Furniture", href: "/categories/home-garden/furniture" },
        { title: "Kitchen", href: "/categories/home-garden/kitchen" },
        { title: "Garden", href: "/categories/home-garden/garden" },
        { title: "Decor", href: "/categories/home-garden/decor" },
      ],
    },
    {
      title: "Sports",
      href: "/categories/sports",
      submenu: [
        { title: "Fitness", href: "/categories/sports/fitness" },
        { title: "Outdoor", href: "/categories/sports/outdoor" },
        { title: "Team Sports", href: "/categories/sports/team-sports" },
        { title: "Water Sports", href: "/categories/sports/water-sports" },
      ],
    },
  ]

  return (
    <div className="flex space-x-8">
      <Link href="/products" className="text-gray-700 hover:text-gray-900 font-medium">
        All Products
      </Link>

      {menuItems.map((item) => (
        <div
          key={item.title}
          className="relative"
          onMouseEnter={() => setActiveMenu(item.title)}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <Link href={item.href} className="flex items-center text-gray-700 hover:text-gray-900 font-medium">
            {item.title}
            <ChevronDown className="ml-1 h-4 w-4" />
          </Link>

          {activeMenu === item.title && (
            <div className="absolute top-full left-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
              <div className="py-2">
                {item.submenu.map((subItem) => (
                  <Link
                    key={subItem.title}
                    href={subItem.href}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    {subItem.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}

      <Link href="/sale" className="text-red-600 hover:text-red-700 font-medium">
        Sale
      </Link>
    </div>
  )
}
