"use client"

import { useState } from "react"
import { Cookie, Settings, Eye, BarChart, Target, Shield } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

const cookieTypes = [
  {
    title: "Essential Cookies",
    icon: Shield,
    description: "Required for basic website functionality and cannot be disabled.",
    required: true,
    examples: [
      "Authentication and login status",
      "Shopping cart contents",
      "Security and fraud prevention",
      "Website preferences and settings",
    ],
  },
  {
    title: "Analytics Cookies",
    icon: BarChart,
    description: "Help us understand how visitors interact with our website to improve user experience.",
    required: false,
    examples: [
      "Page views and user behavior",
      "Traffic sources and referrals",
      "Popular products and content",
      "Website performance metrics",
    ],
  },
  {
    title: "Marketing Cookies",
    icon: Target,
    description: "Used to deliver personalized advertisements and track campaign effectiveness.",
    required: false,
    examples: [
      "Personalized product recommendations",
      "Targeted advertising campaigns",
      "Social media integration",
      "Email marketing preferences",
    ],
  },
  {
    title: "Functional Cookies",
    icon: Settings,
    description: "Enable enhanced functionality and personalization features.",
    required: false,
    examples: [
      "Language and region preferences",
      "Accessibility settings",
      "Customized user interface",
      "Recently viewed products",
    ],
  },
]

export default function CookiesPage() {
  const [cookiePreferences, setCookiePreferences] = useState({
    essential: true,
    analytics: true,
    marketing: false,
    functional: true,
  })

  const handlePreferenceChange = (type: string, enabled: boolean) => {
    setCookiePreferences((prev) => ({
      ...prev,
      [type]: enabled,
    }))
  }

  const savePreferences = () => {
    // Save preferences to localStorage or send to server
    localStorage.setItem("cookiePreferences", JSON.stringify(cookiePreferences))
    alert("Cookie preferences saved!")
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-6">
            <Cookie className="h-12 w-12 mr-4" />
            <h1 className="text-4xl lg:text-5xl font-bold">Cookie Policy</h1>
          </div>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Learn about how we use cookies and similar technologies to enhance your browsing experience.
          </p>
          <p className="text-sm opacity-75 mt-4">Last updated: March 15, 2024</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Introduction */}
        <section className="mb-12">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What Are Cookies?</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Cookies are small text files that are stored on your device when you visit our website. They help us
                  provide you with a better browsing experience by remembering your preferences and understanding how
                  you use our site.
                </p>
                <p>
                  We use both session cookies (which expire when you close your browser) and persistent cookies (which
                  remain on your device for a set period or until you delete them).
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Cookie Types */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Types of Cookies We Use</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We use different types of cookies for various purposes to enhance your experience on our website.
            </p>
          </div>

          <div className="space-y-6">
            {cookieTypes.map((type, index) => (
              <Card key={index} className={type.required ? "border-blue-200 bg-blue-50" : ""}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center text-xl">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                        <type.icon className="h-5 w-5 text-blue-600" />
                      </div>
                      {type.title}
                      {type.required && (
                        <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Required</span>
                      )}
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      <Label htmlFor={`cookie-${index}`} className="text-sm">
                        {type.required ? "Always Active" : "Enable"}
                      </Label>
                      <Switch
                        id={`cookie-${index}`}
                        checked={
                          type.required ||
                          cookiePreferences[type.title.toLowerCase().split(" ")[0] as keyof typeof cookiePreferences]
                        }
                        onCheckedChange={(checked) =>
                          !type.required && handlePreferenceChange(type.title.toLowerCase().split(" ")[0], checked)
                        }
                        disabled={type.required}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{type.description}</p>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Examples:</h4>
                    <ul className="space-y-1">
                      {type.examples.map((example, exampleIndex) => (
                        <li key={exampleIndex} className="flex items-start text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Cookie Preferences */}
        <section className="mb-12">
          <Card className="bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center">
                <Settings className="h-6 w-6 mr-3 text-green-600" />
                Manage Your Cookie Preferences
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-6">
                You can control which cookies we use by adjusting your preferences below. Note that disabling certain
                cookies may affect your browsing experience.
              </p>
              <div className="flex justify-center">
                <Button onClick={savePreferences} size="lg" className="bg-green-600 hover:bg-green-700">
                  Save Cookie Preferences
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Third-Party Cookies */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Third-Party Cookies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-gray-600">
                <p>
                  We may also use third-party cookies from trusted partners to provide additional functionality and
                  improve our services:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Google Analytics</h4>
                    <p className="text-sm">Helps us understand website traffic and user behavior patterns.</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Social Media Platforms</h4>
                    <p className="text-sm">Enable social sharing features and track social media engagement.</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Payment Processors</h4>
                    <p className="text-sm">Secure payment processing and fraud prevention services.</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Customer Support</h4>
                    <p className="text-sm">Live chat functionality and customer service tools.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Browser Controls */}
        <section className="mb-12">
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center">
                <Eye className="h-6 w-6 mr-3 text-blue-600" />
                Browser Cookie Controls
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-gray-600">
                <p>
                  Most web browsers allow you to control cookies through their settings. You can usually find these
                  options in the "Privacy" or "Security" section of your browser settings.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">What You Can Do:</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• View and delete existing cookies</li>
                      <li>• Block all cookies from specific sites</li>
                      <li>• Block third-party cookies</li>
                      <li>• Clear cookies when you close your browser</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Important Note:</h4>
                    <p className="text-sm">
                      Blocking or deleting cookies may affect your ability to use certain features of our website, such
                      as staying logged in or maintaining items in your shopping cart.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Contact Information */}
        <section>
          <Card className="bg-gray-50">
            <CardHeader>
              <CardTitle className="text-2xl">Questions About Cookies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-gray-600">
                <p>If you have any questions about our use of cookies or this Cookie Policy, please contact us:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Email</h4>
                    <p>privacy@modernshop.com</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Phone</h4>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>
                <p className="text-sm mt-4">
                  We will update this Cookie Policy as needed to reflect changes in our practices or applicable laws.
                  Please check this page periodically for updates.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
