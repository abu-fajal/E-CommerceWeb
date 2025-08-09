import { RotateCcw, Clock, Shield, CreditCard, Package, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const returnSteps = [
  {
    step: 1,
    title: "Initiate Return",
    description: "Log into your account and select the item you want to return from your order history.",
    icon: Package,
  },
  {
    step: 2,
    title: "Print Label",
    description: "Print the prepaid return shipping label we'll email to you within 24 hours.",
    icon: Shield,
  },
  {
    step: 3,
    title: "Pack & Ship",
    description: "Pack the item securely in its original packaging and attach the return label.",
    icon: RotateCcw,
  },
  {
    step: 4,
    title: "Refund Processed",
    description: "Once we receive your return, we'll process your refund within 3-5 business days.",
    icon: CreditCard,
  },
]

const returnPolicies = [
  {
    title: "30-Day Return Window",
    description: "You have 30 days from the delivery date to return most items for a full refund.",
    icon: Clock,
  },
  {
    title: "Original Condition",
    description: "Items must be in original condition with all tags, packaging, and accessories included.",
    icon: Package,
  },
  {
    title: "Free Return Shipping",
    description: "We provide prepaid return labels for all eligible returns within the US.",
    icon: Shield,
  },
  {
    title: "Fast Refunds",
    description: "Refunds are processed within 3-5 business days of receiving your return.",
    icon: CreditCard,
  },
]

const nonReturnableItems = [
  "Personalized or customized items",
  "Perishable goods",
  "Intimate or sanitary goods",
  "Items damaged by misuse",
  "Digital downloads",
  "Gift cards",
]

export default function ReturnsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Returns & Exchanges</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Easy returns and exchanges with our hassle-free 30-day return policy.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Return Policy Overview */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Return Policy</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We want you to be completely satisfied with your purchase. If you're not happy, we'll make it right.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {returnPolicies.map((policy, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <policy.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">{policy.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{policy.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* How to Return */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How to Return an Item</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow these simple steps to return your item and get your refund processed quickly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {returnSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm font-bold text-gray-900">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Start Return CTA */}
        <section className="mb-16">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Start a Return?</h3>
              <p className="text-gray-600 mb-6">
                Log into your account to initiate a return for any eligible items from your recent orders.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Start Return Process
                </Button>
                <Button variant="outline" size="lg">
                  View Order History
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Exchange Policy */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Exchanges Made Easy</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Need a different size or color? We make exchanges simple and convenient. You can exchange most items
                  within 30 days of delivery.
                </p>
                <p>
                  For exchanges, simply follow the same return process and place a new order for the item you want.
                  We'll process your refund quickly so you can get exactly what you need.
                </p>
                <p>
                  If the new item costs more, you'll pay the difference. If it costs less, we'll refund the difference
                  to your original payment method.
                </p>
              </div>
              <div className="mt-6">
                <Button className="bg-green-600 hover:bg-green-700">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Start Exchange
                </Button>
              </div>
            </div>
            <div>
              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <CardTitle className="text-center text-xl">Exchange Benefits</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                      Same 30-day window as returns
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                      Free return shipping included
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                      Quick refund processing
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                      No restocking fees
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Non-Returnable Items */}
        <section>
          <Card className="bg-red-50 border-red-200">
            <CardHeader>
              <CardTitle className="text-xl text-red-800">Items That Cannot Be Returned</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                For health, safety, and quality reasons, the following items cannot be returned:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {nonReturnableItems.map((item, index) => (
                  <div key={index} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-red-400 rounded-full mr-3 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <p className="text-gray-600 mt-4 text-sm">
                If you have questions about whether your item is eligible for return, please contact our customer
                service team.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
