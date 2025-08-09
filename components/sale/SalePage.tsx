"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Clock, Star, Heart, ShoppingCart, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useCart } from "@/contexts/CartContext"
import { useWishlist } from "@/contexts/WishlistContext"

const saleProducts = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 99.99,
    originalPrice: 199.99,
    discount: 50,
    rating: 4.5,
    reviews: 128,
    image: "/wireless-headphones.png",
    badge: "Flash Sale",
    inStock: true,
    sold: 85,
    total: 100,
    timeLeft: "2h 15m",
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 149.99,
    originalPrice: 299.99,
    discount: 50,
    rating: 4.8,
    reviews: 256,
    image: "/smartwatch-lifestyle.png",
    badge: "Limited Time",
    inStock: true,
    sold: 67,
    total: 80,
    timeLeft: "5h 42m",
  },
  {
    id: 3,
    name: "Premium Laptop Backpack",
    price: 39.99,
    originalPrice: 79.99,
    discount: 50,
    rating: 4.3,
    reviews: 89,
    image: "/laptop-backpack.png",
    badge: "Clearance",
    inStock: true,
    sold: 23,
    total: 50,
    timeLeft: "1d 8h",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 74.99,
    originalPrice: 149.99,
    discount: 50,
    rating: 4.6,
    reviews: 167,
    image: "/bluetooth-speaker.png",
    badge: "Hot Deal",
    inStock: true,
    sold: 92,
    total: 100,
    timeLeft: "3h 28m",
  },
  {
    id: 5,
    name: "Gaming Keyboard",
    price: 64.99,
    originalPrice: 129.99,
    discount: 50,
    rating: 4.7,
    reviews: 203,
    image: "/gaming-keyboard.png",
    badge: "Weekend Sale",
    inStock: true,
    sold: 45,
    total: 75,
    timeLeft: "12h 15m",
  },
  {
    id: 6,
    name: "Wireless Charger",
    price: 19.99,
    originalPrice: 39.99,
    discount: 50,
    rating: 4.2,
    reviews: 94,
    image: "/wireless-charger.png",
    badge: "Daily Deal",
    inStock: true,
    sold: 156,
    total: 200,
    timeLeft: "6h 33m",
  },
]

export default function SalePage() {
  const [filter, setFilter] = useState("all")
  const { addItem } = useCart()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, items: wishlistItems } = useWishlist()

  const isInWishlist = (productId: number) => {
    return wishlistItems.some((item) => item.id === productId)
  }

  const handleWishlistToggle = (product: any) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    })
  }

  return (
    <div>
      {/* Sale Hero Banner */}
      <div className="relative bg-gradient-to-r from-red-600 to-orange-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Flame className="h-8 w-8 mr-2 text-yellow-300" />
              <span className="text-2xl font-bold">MEGA SALE</span>
              <Flame className="h-8 w-8 ml-2 text-yellow-300" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              UP TO <span className="text-yellow-300">70% OFF</span>
            </h1>
            <p className="text-xl mb-8 opacity-90">Limited time offers on your favorite products. Don't miss out!</p>
            <div className="flex items-center justify-center space-x-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold">2</div>
                <div className="text-sm opacity-75">Days</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">14</div>
                <div className="text-sm opacity-75">Hours</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">32</div>
                <div className="text-sm opacity-75">Minutes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">18</div>
                <div className="text-sm opacity-75">Seconds</div>
              </div>
            </div>
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 font-semibold">
              Shop Now
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          {["all", "flash", "clearance", "weekend"].map((filterType) => (
            <Button
              key={filterType}
              variant={filter === filterType ? "default" : "outline"}
              onClick={() => setFilter(filterType)}
              className="capitalize"
            >
              {filterType === "all" ? "All Deals" : `${filterType} Sale`}
            </Button>
          ))}
        </div>

        {/* Sale Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {saleProducts.map((product) => (
            <Card
              key={product.id}
              className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-red-100"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-red-500 text-white">{product.badge}</Badge>
                  <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
                    -{product.discount}%
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleWishlistToggle(product)}
                    className="absolute bottom-3 right-3 bg-white/80 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? "text-red-500 fill-current" : ""}`} />
                  </Button>

                  {/* Time Left Overlay */}
                  <div className="absolute bottom-3 left-3 bg-black/80 text-white px-3 py-1 rounded-full text-sm flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {product.timeLeft}
                  </div>
                </div>

                <div className="p-6">
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-semibold text-gray-900 mb-2 hover:text-red-600 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
                  </div>

                  <div className="flex items-center space-x-3 mb-4">
                    <span className="text-2xl font-bold text-red-600">${product.price}</span>
                    <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                      <span>
                        Sold: {product.sold}/{product.total}
                      </span>
                      <span>{Math.round((product.sold / product.total) * 100)}%</span>
                    </div>
                    <Progress value={(product.sold / product.total) * 100} className="h-2" />
                  </div>

                  <Button onClick={() => handleAddToCart(product)} className="w-full bg-red-600 hover:bg-red-700">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Don't Miss Future Sales!</h2>
          <p className="text-gray-600 mb-6">Subscribe to get notified about exclusive deals and flash sales.</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <Button className="bg-red-600 hover:bg-red-700 px-8">Subscribe</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
