import { Truck, Clock, Globe, Shield, Package } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const shippingOptions = [
  {
    name: "Standard Shipping",
    price: "Free on orders $50+",
    time: "3-5 business days",
    description: "Our most popular shipping option with reliable delivery times.",
    icon: Truck,
  },
  {
    name: "Express Shipping",
    price: "$9.99",
    time: "1-2 business days",
    description: "Fast delivery for when you need your items quickly.",
    icon: Clock,
  },
  {
    name: "Overnight Shipping",
    price: "$19.99",
    time: "Next business day",
    description: "Get your order the next business day by 6 PM.",
    icon: Package,
  },
  {
    name: "International Shipping",
    price: "Varies by location",
    time: "7-14 business days",
    description: "We ship to over 25 countries worldwide.",
    icon: Globe,
  },
]

const policies = [
  {
    title: "Processing Time",
    content:
      "Orders are typically processed within 1-2 business days. Orders placed on weekends or holidays will be processed the next business day.",
  },
  {
    title: "Shipping Restrictions",
    content:
      "Some items may have shipping restrictions based on size, weight, or destination. These restrictions will be noted on the product page.",
  },
  {
    title: "Address Accuracy",
    content:
      "Please ensure your shipping address is accurate. We are not responsible for packages delivered to incorrect addresses provided by the customer.",
  },
  {
    title: "Delivery Confirmation",
    content:
      "All packages require a signature upon delivery. If you're not available, the carrier will leave a delivery notice with pickup instructions.",
  },
]

export default function ShippingPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Shipping Information</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Fast, reliable shipping options to get your orders to you quickly and safely.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Shipping Options */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Shipping Options</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the shipping method that works best for you. All orders are carefully packaged and tracked.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {shippingOptions.map((option, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <option.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{option.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="mb-4">
                    <div className="text-2xl font-bold text-blue-600 mb-1">{option.price}</div>
                    <div className="text-gray-600">{option.time}</div>
                  </div>
                  <p className="text-gray-600 text-sm">{option.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Free Shipping Banner */}
        <section className="mb-16">
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardContent className="p-8 text-center">
              <div className="flex items-center justify-center mb-4">
                <Truck className="h-12 w-12 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Free Standard Shipping</h3>
              <p className="text-lg text-gray-600 mb-4">
                Enjoy free standard shipping on all orders over $50. No minimum quantity required!
              </p>
              <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                <Shield className="h-4 w-4 mr-2" />
                Fully Insured & Tracked
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Shipping Policies */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Shipping Policies</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Important information about our shipping process and policies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {policies.map((policy, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{policy.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{policy.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* International Shipping */}
        <section className="mb-16">
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl">International Shipping</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                We proudly ship to customers in over 25 countries worldwide. International shipping rates and delivery
                times vary by destination.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">Delivery Time</h4>
                  <p className="text-gray-600">7-14 business days</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Customs & Duties</h4>
                  <p className="text-gray-600">Customer responsibility</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Tracking</h4>
                  <p className="text-gray-600">Full tracking provided</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Order Tracking */}
        <section>
          <Card className="bg-gray-50">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-gray-600" />
              </div>
              <CardTitle className="text-2xl">Order Tracking</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Track your order every step of the way. You'll receive email notifications with tracking information
                once your order ships.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                    1
                  </div>
                  <span className="text-gray-700">Order Confirmed</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                    2
                  </div>
                  <span className="text-gray-700">Processing</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                    3
                  </div>
                  <span className="text-gray-700">Shipped</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                    4
                  </div>
                  <span className="text-gray-700">Delivered</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
