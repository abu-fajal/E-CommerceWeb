"use client"
import Image from "next/image"
import Link from "next/link"
import { Star, Heart, ShoppingCart, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/contexts/CartContext"
import { useWishlist } from "@/contexts/WishlistContext"

// Mock product data
const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.5,
    reviews: 128,
    image: "/wireless-headphones.png",
    badge: "Best Seller",
    inStock: true,
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviews: 256,
    image: "/smartwatch-lifestyle.png",
    badge: "New",
    inStock: true,
  },
  {
    id: 3,
    name: "Premium Laptop Backpack",
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.3,
    reviews: 89,
    image: "/laptop-backpack.png",
    badge: "Sale",
    inStock: true,
  },
  {
    id: 4,
    name: "Portable Bluetooth Speaker",
    price: 149.99,
    originalPrice: 199.99,
    rating: 4.6,
    reviews: 167,
    image: "/bluetooth-speaker.png",
    badge: "Popular",
    inStock: false,
  },
  {
    id: 5,
    name: "Gaming Mechanical Keyboard",
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.7,
    reviews: 203,
    image: "/gaming-keyboard.png",
    badge: "Hot",
    inStock: true,
  },
  {
    id: 6,
    name: "Wireless Charging Pad",
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.2,
    reviews: 94,
    image: "/wireless-charger.png",
    badge: "Deal",
    inStock: true,
  },
]

interface ProductGridProps {
  viewMode: "grid" | "list"
  sortBy: string
}

export default function ProductGrid({ viewMode, sortBy }: ProductGridProps) {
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

  if (viewMode === "list") {
    return (
      <div className="space-y-4">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="flex">
                <div className="relative w-48 h-48">
                  <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                  {product.badge && <Badge className="absolute top-3 left-3">{product.badge}</Badge>}
                </div>
                <div className="flex-1 p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <Link href={`/products/${product.id}`}>
                        <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors mb-2">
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
                        <span className="text-sm text-gray-600 ml-2">({product.reviews} reviews)</span>
                      </div>
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                        <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
                        <span className="text-green-600 font-medium">
                          Save ${(product.originalPrice - product.price).toFixed(2)}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-4">
                        High-quality product with excellent features and great value for money.
                      </p>
                    </div>
                    <div className="flex flex-col space-y-2 ml-6">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleWishlistToggle(product)}
                        className={isInWishlist(product.id) ? "text-red-500" : ""}
                      >
                        <Heart className={`h-5 w-5 ${isInWishlist(product.id) ? "fill-current" : ""}`} />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Eye className="h-5 w-5" />
                      </Button>
                      <Button
                        onClick={() => handleAddToCart(product)}
                        disabled={!product.inStock}
                        className="min-w-[120px]"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        {product.inStock ? "Add to Cart" : "Out of Stock"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
          <CardContent className="p-0">
            <div className="relative overflow-hidden">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                width={300}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {product.badge && <Badge className="absolute top-3 left-3">{product.badge}</Badge>}
              <div className="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-white/80 hover:bg-white"
                  onClick={() => handleWishlistToggle(product)}
                >
                  <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? "text-red-500 fill-current" : ""}`} />
                </Button>
                <Button variant="ghost" size="icon" className="bg-white/80 hover:bg-white">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white font-semibold">Out of Stock</span>
                </div>
              )}
            </div>
            <div className="p-4">
              <Link href={`/products/${product.id}`}>
                <h3 className="font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors line-clamp-2">
                  {product.name}
                </h3>
              </Link>
              <div className="flex items-center mb-2">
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
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-gray-900">${product.price}</span>
                  <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                </div>
              </div>
              <Button onClick={() => handleAddToCart(product)} disabled={!product.inStock} className="w-full">
                <ShoppingCart className="h-4 w-4 mr-2" />
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
