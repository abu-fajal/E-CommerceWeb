"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Grid, List, Filter, SortAsc, Star, Heart, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import ProductFilters from "@/components/products/ProductFilters"
import { useCart } from "@/contexts/CartContext"
import { useWishlist } from "@/contexts/WishlistContext"

// Mock category data
const categoryData = {
  electronics: {
    name: "Electronics",
    description: "Discover the latest in technology and electronics",
    banner: "/electronics-banner.png",
    products: [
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
    ],
  },
  clothing: {
    name: "Fashion & Clothing",
    description: "Trendy fashion for every style and occasion",
    banner: "/fashion-banner.png",
    products: [
      {
        id: 7,
        name: "Premium Cotton T-Shirt",
        price: 29.99,
        originalPrice: 39.99,
        rating: 4.3,
        reviews: 89,
        image: "/cotton-tshirt.png",
        badge: "Popular",
        inStock: true,
      },
      {
        id: 8,
        name: "Designer Jeans",
        price: 89.99,
        originalPrice: 119.99,
        rating: 4.6,
        reviews: 156,
        image: "/designer-jeans.png",
        badge: "Sale",
        inStock: true,
      },
      {
        id: 9,
        name: "Running Sneakers",
        price: 129.99,
        originalPrice: 159.99,
        rating: 4.8,
        reviews: 234,
        image: "/running-sneakers.png",
        badge: "Best Seller",
        inStock: false,
      },
      {
        id: 10,
        name: "Leather Jacket",
        price: 199.99,
        originalPrice: 249.99,
        rating: 4.7,
        reviews: 78,
        image: "/leather-jacket.png",
        badge: "Premium",
        inStock: true,
      },
    ],
  },
  home: {
    name: "Home & Garden",
    description: "Transform your living space with our home essentials",
    banner: "/home-garden-banner.png",
    products: [
      {
        id: 11,
        name: "Modern Table Lamp",
        price: 79.99,
        originalPrice: 99.99,
        rating: 4.4,
        reviews: 67,
        image: "/table-lamp.png",
        badge: "New",
        inStock: true,
      },
      {
        id: 12,
        name: "Ceramic Plant Pot Set",
        price: 49.99,
        originalPrice: 69.99,
        rating: 4.5,
        reviews: 123,
        image: "/plant-pot-set.png",
        badge: "Popular",
        inStock: true,
      },
      {
        id: 13,
        name: "Kitchen Knife Set",
        price: 159.99,
        originalPrice: 199.99,
        rating: 4.9,
        reviews: 189,
        image: "/knife-set.png",
        badge: "Premium",
        inStock: true,
      },
      {
        id: 14,
        name: "Garden Tool Kit",
        price: 89.99,
        originalPrice: 119.99,
        rating: 4.3,
        reviews: 45,
        image: "/garden-tools.png",
        badge: "Sale",
        inStock: true,
      },
    ],
  },
  sports: {
    name: "Sports & Fitness",
    description: "Gear up for your active lifestyle",
    banner: "/sports-banner.png",
    products: [
      {
        id: 15,
        name: "Yoga Mat Premium",
        price: 39.99,
        originalPrice: 59.99,
        rating: 4.6,
        reviews: 234,
        image: "/yoga-mat.png",
        badge: "Best Seller",
        inStock: true,
      },
      {
        id: 16,
        name: "Adjustable Dumbbells",
        price: 299.99,
        originalPrice: 399.99,
        rating: 4.8,
        reviews: 156,
        image: "/dumbbells.png",
        badge: "Popular",
        inStock: true,
      },
      {
        id: 17,
        name: "Resistance Bands Set",
        price: 24.99,
        originalPrice: 34.99,
        rating: 4.4,
        reviews: 89,
        image: "/resistance-bands.png",
        badge: "Deal",
        inStock: true,
      },
      {
        id: 18,
        name: "Water Bottle Insulated",
        price: 19.99,
        originalPrice: 29.99,
        rating: 4.5,
        reviews: 167,
        image: "/water-bottle.png",
        badge: "Eco-Friendly",
        inStock: true,
      },
    ],
  },
}

interface CategoryPageProps {
  category: string
}

export default function CategoryPage({ category }: CategoryPageProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("popularity")
  const [showFilters, setShowFilters] = useState(false)

  const { addItem } = useCart()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, items: wishlistItems } = useWishlist()

  const categoryInfo = categoryData[category as keyof typeof categoryData]

  if (!categoryInfo) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Category Not Found</h1>
        <p className="text-gray-600 mb-8">The category you're looking for doesn't exist.</p>
        <Button asChild>
          <Link href="/products">Browse All Products</Link>
        </Button>
      </div>
    )
  }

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
      {/* Category Banner */}
      <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">{categoryInfo.name}</h1>
              <p className="text-xl opacity-90 mb-6">{categoryInfo.description}</p>
              <div className="flex items-center space-x-4">
                <span className="text-sm">Showing {categoryInfo.products.length} products</span>
                <span className="text-sm">•</span>
                <span className="text-sm">Free shipping available</span>
              </div>
            </div>
            <div className="relative">
              <Image
                src={categoryInfo.banner || "/placeholder.svg"}
                alt={categoryInfo.name}
                width={500}
                height={300}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-1/4 ${showFilters ? "block" : "hidden lg:block"}`}>
            <ProductFilters />
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{categoryInfo.name}</h2>
                <p className="text-gray-600">
                  Showing 1-{categoryInfo.products.length} of {categoryInfo.products.length} results
                </p>
              </div>

              <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                {/* Mobile Filter Toggle */}
                <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="lg:hidden">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>

                {/* View Mode Toggle */}
                <div className="flex border rounded-lg">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>

                {/* Sort Dropdown */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SortAsc className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popularity">Most Popular</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="newest">Newest Arrivals</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Products Grid */}
            <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
              {categoryInfo.products.map((product) => (
                <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <CardContent className="p-0">
                    {viewMode === "grid" ? (
                      <>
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
                              <Heart
                                className={`h-4 w-4 ${isInWishlist(product.id) ? "text-red-500 fill-current" : ""}`}
                              />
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
                          <Button
                            onClick={() => handleAddToCart(product)}
                            disabled={!product.inStock}
                            className="w-full"
                          >
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            {product.inStock ? "Add to Cart" : "Out of Stock"}
                          </Button>
                        </div>
                      </>
                    ) : (
                      <div className="flex">
                        <div className="relative w-48 h-48">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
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
                                        i < Math.floor(product.rating)
                                          ? "text-yellow-400 fill-current"
                                          : "text-gray-300"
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
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
