"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Search, HelpCircle, MessageCircle, Phone, Mail } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

const faqCategories = [
  {
    title: "Orders & Payment",
    icon: "💳",
    faqs: [
      {
        question: "How do I place an order?",
        answer:
          "Simply browse our products, add items to your cart, and proceed to checkout. You'll need to create an account or sign in, provide shipping information, and select a payment method to complete your order.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, and Google Pay. All payments are processed securely through our encrypted payment system.",
      },
      {
        question: "Can I modify or cancel my order?",
        answer:
          "You can modify or cancel your order within 1 hour of placing it by contacting our customer service team. After this window, orders enter processing and cannot be changed.",
      },
      {
        question: "Do you offer payment plans?",
        answer:
          "Yes, we partner with Klarna and Afterpay to offer buy-now-pay-later options for orders over $50. These options are available at checkout for eligible customers.",
      },
    ],
  },
  {
    title: "Shipping & Delivery",
    icon: "🚚",
    faqs: [
      {
        question: "How much does shipping cost?",
        answer:
          "Standard shipping is free on orders over $50. For orders under $50, standard shipping costs $5.99. Express shipping is $9.99 and overnight shipping is $19.99.",
      },
      {
        question: "How long does delivery take?",
        answer:
          "Standard shipping takes 3-5 business days, express shipping takes 1-2 business days, and overnight shipping delivers the next business day. International shipping takes 7-14 business days.",
      },
      {
        question: "Do you ship internationally?",
        answer:
          "Yes, we ship to over 25 countries worldwide. International shipping costs and delivery times vary by destination. Customs duties and taxes are the responsibility of the customer.",
      },
      {
        question: "How can I track my order?",
        answer:
          "Once your order ships, you'll receive a tracking number via email. You can also track your order by logging into your account and viewing your order history.",
      },
    ],
  },
  {
    title: "Returns & Exchanges",
    icon: "↩️",
    faqs: [
      {
        question: "What is your return policy?",
        answer:
          "We offer a 30-day return policy for most items. Items must be in original condition with tags attached. We provide free return shipping labels for all eligible returns within the US.",
      },
      {
        question: "How do I return an item?",
        answer:
          "Log into your account, go to your order history, and select the item you want to return. We'll email you a prepaid return label within 24 hours. Pack the item securely and ship it back to us.",
      },
      {
        question: "How long does it take to get my refund?",
        answer:
          "Refunds are processed within 3-5 business days of receiving your return. The refund will be credited to your original payment method.",
      },
      {
        question: "Can I exchange an item for a different size or color?",
        answer:
          "Yes, you can exchange items within 30 days. Follow the return process and place a new order for the item you want. We'll process your refund quickly for the returned item.",
      },
    ],
  },
  {
    title: "Account & Security",
    icon: "🔐",
    faqs: [
      {
        question: "How do I create an account?",
        answer:
          "Click 'Sign Up' in the top right corner of our website. You'll need to provide your email address, create a password, and verify your email to complete the registration process.",
      },
      {
        question: "I forgot my password. How do I reset it?",
        answer:
          "Click 'Forgot Password' on the login page and enter your email address. We'll send you a password reset link that's valid for 24 hours.",
      },
      {
        question: "Is my personal information secure?",
        answer:
          "Yes, we use industry-standard SSL encryption to protect your personal and payment information. We never store your credit card details on our servers and comply with all data protection regulations.",
      },
      {
        question: "How do I update my account information?",
        answer:
          "Log into your account and go to 'My Profile' to update your personal information, shipping addresses, and communication preferences.",
      },
    ],
  },
  {
    title: "Products & Inventory",
    icon: "📦",
    faqs: [
      {
        question: "Are your product photos accurate?",
        answer:
          "We strive to display products as accurately as possible. However, colors may vary slightly due to monitor settings. All product dimensions and specifications are clearly listed on each product page.",
      },
      {
        question: "What if an item is out of stock?",
        answer:
          "Out of stock items will show as unavailable on the product page. You can sign up for restock notifications to be alerted when the item becomes available again.",
      },
      {
        question: "Do you offer product warranties?",
        answer:
          "Many of our products come with manufacturer warranties. Warranty information is listed on individual product pages. We also offer extended warranty options for electronics and appliances.",
      },
      {
        question: "Can I get product recommendations?",
        answer:
          "Yes! Our website shows personalized recommendations based on your browsing history. You can also contact our customer service team for personalized product advice.",
      },
    ],
  },
]

const contactOptions = [
  {
    title: "Live Chat",
    description: "Chat with our support team",
    icon: MessageCircle,
    action: "Start Chat",
    available: "24/7",
  },
  {
    title: "Phone Support",
    description: "Call us at (555) 123-4567",
    icon: Phone,
    action: "Call Now",
    available: "Mon-Fri 9AM-6PM EST",
  },
  {
    title: "Email Support",
    description: "Send us an email",
    icon: Mail,
    action: "Send Email",
    available: "Response within 24 hours",
  },
]

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggleItem = (id: string) => {
    setOpenItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const filteredFAQs = faqCategories.map((category) => ({
    ...category,
    faqs: category.faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase()),
    ),
  }))

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
            Find answers to common questions about our products, services, and policies.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white text-gray-900 placeholder-gray-500"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* FAQ Categories */}
        <div className="space-y-8">
          {filteredFAQs.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              {category.faqs.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center text-2xl">
                      <span className="text-2xl mr-3">{category.icon}</span>
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {category.faqs.map((faq, faqIndex) => {
                        const itemId = `${categoryIndex}-${faqIndex}`
                        const isOpen = openItems.includes(itemId)

                        return (
                          <Collapsible key={faqIndex} open={isOpen} onOpenChange={() => toggleItem(itemId)}>
                            <CollapsibleTrigger asChild>
                              <Button
                                variant="ghost"
                                className="w-full justify-between text-left p-4 h-auto hover:bg-gray-50"
                              >
                                <span className="font-medium text-gray-900">{faq.question}</span>
                                {isOpen ? (
                                  <ChevronUp className="h-5 w-5 text-gray-500" />
                                ) : (
                                  <ChevronDown className="h-5 w-5 text-gray-500" />
                                )}
                              </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent className="px-4 pb-4">
                              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                            </CollapsibleContent>
                          </Collapsible>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          ))}
        </div>

        {/* No Results */}
        {searchTerm && filteredFAQs.every((category) => category.faqs.length === 0) && (
          <div className="text-center py-12">
            <HelpCircle className="h-24 w-24 mx-auto text-gray-400 mb-6" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600 mb-6">
              We couldn't find any FAQs matching "{searchTerm}". Try a different search term or contact our support
              team.
            </p>
            <Button onClick={() => setSearchTerm("")}>Clear Search</Button>
          </div>
        )}

        {/* Contact Support */}
        <section className="mt-16">
          <Card className="bg-gray-50">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Still Need Help?</CardTitle>
              <p className="text-gray-600">
                Can't find what you're looking for? Our customer support team is here to help.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {contactOptions.map((option, index) => (
                  <Card key={index} className="text-center hover:shadow-md transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <option.icon className="h-8 w-8 text-blue-600" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">{option.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{option.description}</p>
                      <p className="text-xs text-gray-500 mb-4">{option.available}</p>
                      <Button className="w-full">{option.action}</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
