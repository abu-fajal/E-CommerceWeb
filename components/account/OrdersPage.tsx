"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Package, Truck, CheckCircle, Clock, Eye, Download, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const orders = [
  {
    id: "ORD-12345",
    date: "2024-03-15",
    status: "delivered",
    total: 299.99,
    items: [
      {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 199.99,
        quantity: 1,
        image: "/wireless-headphones.png",
      },
      {
        id: 2,
        name: "Phone Case",
        price: 29.99,
        quantity: 2,
        image: "/phone-case.png",
      },
    ],
    shipping: {
      address: "123 Main St, New York, NY 10001",
      method: "Standard Shipping",
      tracking: "TRK123456789",
    },
    timeline: [
      { status: "Order Placed", date: "2024-03-15 10:30 AM", completed: true },
      { status: "Payment Confirmed", date: "2024-03-15 10:32 AM", completed: true },
      { status: "Processing", date: "2024-03-15 2:15 PM", completed: true },
      { status: "Shipped", date: "2024-03-16 9:00 AM", completed: true },
      { status: "Out for Delivery", date: "2024-03-18 8:30 AM", completed: true },
      { status: "Delivered", date: "2024-03-18 3:45 PM", completed: true },
    ],
  },
  {
    id: "ORD-12346",
    date: "2024-03-12",
    status: "shipped",
    total: 149.99,
    items: [
      {
        id: 3,
        name: "Smart Fitness Watch",
        price: 149.99,
        quantity: 1,
        image: "/smartwatch-lifestyle.png",
      },
    ],
    shipping: {
      address: "123 Main St, New York, NY 10001",
      method: "Express Shipping",
      tracking: "TRK987654321",
    },
    timeline: [
      { status: "Order Placed", date: "2024-03-12 2:15 PM", completed: true },
      { status: "Payment Confirmed", date: "2024-03-12 2:17 PM", completed: true },
      { status: "Processing", date: "2024-03-12 4:30 PM", completed: true },
      { status: "Shipped", date: "2024-03-13 11:00 AM", completed: true },
      { status: "Out for Delivery", date: "", completed: false },
      { status: "Delivered", date: "", completed: false },
    ],
  },
  {
    id: "ORD-12347",
    date: "2024-03-10",
    status: "processing",
    total: 79.99,
    items: [
      {
        id: 4,
        name: "Laptop Backpack",
        price: 79.99,
        quantity: 1,
        image: "/laptop-backpack.png",
      },
    ],
    shipping: {
      address: "123 Main St, New York, NY 10001",
      method: "Standard Shipping",
      tracking: "",
    },
    timeline: [
      { status: "Order Placed", date: "2024-03-10 11:20 AM", completed: true },
      { status: "Payment Confirmed", date: "2024-03-10 11:22 AM", completed: true },
      { status: "Processing", date: "2024-03-10 1:45 PM", completed: true },
      { status: "Shipped", date: "", completed: false },
      { status: "Out for Delivery", date: "", completed: false },
      { status: "Delivered", date: "", completed: false },
    ],
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "delivered":
      return <CheckCircle className="h-5 w-5 text-green-600" />
    case "shipped":
      return <Truck className="h-5 w-5 text-blue-600" />
    case "processing":
      return <Package className="h-5 w-5 text-yellow-600" />
    default:
      return <Clock className="h-5 w-5 text-gray-600" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "delivered":
      return "bg-green-100 text-green-800"
    case "shipped":
      return "bg-blue-100 text-blue-800"
    case "processing":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<any>(null)

  const filteredOrders = orders.filter((order) => {
    if (activeTab === "all") return true
    return order.status === activeTab
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Orders</h1>
        <p className="text-gray-600">Track and manage your orders</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Orders</TabsTrigger>
          <TabsTrigger value="processing">Processing</TabsTrigger>
          <TabsTrigger value="shipped">Shipped</TabsTrigger>
          <TabsTrigger value="delivered">Delivered</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <div className="space-y-6">
            {filteredOrders.map((order) => (
              <Card key={order.id} className="overflow-hidden">
                <CardHeader className="bg-gray-50">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{order.id}</CardTitle>
                      <p className="text-sm text-gray-600">Placed on {new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                      <Badge className={getStatusColor(order.status)}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1 capitalize">{order.status}</span>
                      </Badge>
                      <span className="font-semibold text-lg">${order.total}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Order Items */}
                    <div className="lg:col-span-2">
                      <h4 className="font-semibold mb-4">Items ({order.items.length})</h4>
                      <div className="space-y-4">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex items-center space-x-4">
                            <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                              <Image
                                src={item.image || "/placeholder.svg"}
                                alt={item.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h5 className="font-medium">{item.name}</h5>
                              <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium">${item.price}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Actions */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Shipping Address</h4>
                        <p className="text-sm text-gray-600">{order.shipping.address}</p>
                      </div>

                      {order.shipping.tracking && (
                        <div>
                          <h4 className="font-semibold mb-2">Tracking Number</h4>
                          <p className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">{order.shipping.tracking}</p>
                        </div>
                      )}

                      <div className="flex flex-col space-y-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" onClick={() => setSelectedOrder(order)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Order Details - {selectedOrder?.id}</DialogTitle>
                            </DialogHeader>
                            {selectedOrder && (
                              <div className="space-y-6">
                                {/* Order Timeline */}
                                <div>
                                  <h4 className="font-semibold mb-4">Order Timeline</h4>
                                  <div className="space-y-4">
                                    {selectedOrder.timeline.map((step: any, index: number) => (
                                      <div key={index} className="flex items-center space-x-4">
                                        <div
                                          className={`w-4 h-4 rounded-full ${step.completed ? "bg-green-500" : "bg-gray-300"}`}
                                        />
                                        <div className="flex-1">
                                          <p
                                            className={`font-medium ${step.completed ? "text-gray-900" : "text-gray-500"}`}
                                          >
                                            {step.status}
                                          </p>
                                          {step.date && <p className="text-sm text-gray-600">{step.date}</p>}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Order Items */}
                                <div>
                                  <h4 className="font-semibold mb-4">Items</h4>
                                  <div className="space-y-3">
                                    {selectedOrder.items.map((item: any) => (
                                      <div key={item.id} className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                          <div className="relative w-12 h-12 rounded overflow-hidden">
                                            <Image
                                              src={item.image || "/placeholder.svg"}
                                              alt={item.name}
                                              fill
                                              className="object-cover"
                                            />
                                          </div>
                                          <div>
                                            <p className="font-medium">{item.name}</p>
                                            <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                                          </div>
                                        </div>
                                        <p className="font-medium">${item.price}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

                        <Button variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Download Invoice
                        </Button>

                        {order.status === "delivered" && (
                          <Button variant="outline">
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Return/Exchange
                          </Button>
                        )}

                        {order.shipping.tracking && (
                          <Button variant="outline" asChild>
                            <Link href={`/track/${order.shipping.tracking}`}>
                              <Truck className="h-4 w-4 mr-2" />
                              Track Package
                            </Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-24 w-24 mx-auto text-gray-400 mb-6" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders found</h3>
          <p className="text-gray-600 mb-6">You haven't placed any orders yet.</p>
          <Button asChild>
            <Link href="/products">Start Shopping</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
