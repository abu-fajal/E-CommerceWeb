import { FileText, Scale, Shield, AlertTriangle, Users, Globe } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const termsSections = [
  {
    title: "Acceptance of Terms",
    icon: FileText,
    content: [
      "By accessing and using ModernShop, you accept and agree to be bound by these Terms of Service",
      "If you do not agree to these terms, you may not use our website or services",
      "We reserve the right to modify these terms at any time with notice to users",
      "Continued use of our services after changes constitutes acceptance of new terms",
    ],
  },
  {
    title: "User Accounts",
    icon: Users,
    content: [
      "You must provide accurate and complete information when creating an account",
      "You are responsible for maintaining the confidentiality of your account credentials",
      "You must notify us immediately of any unauthorized use of your account",
      "We reserve the right to suspend or terminate accounts that violate these terms",
      "One person may not maintain multiple accounts without our permission",
    ],
  },
  {
    title: "Orders and Payments",
    icon: Scale,
    content: [
      "All orders are subject to acceptance and availability",
      "Prices are subject to change without notice until order confirmation",
      "We reserve the right to refuse or cancel any order for any reason",
      "Payment must be received before order processing and shipment",
      "All sales are final unless covered by our return policy",
    ],
  },
  {
    title: "Prohibited Uses",
    icon: AlertTriangle,
    content: [
      "You may not use our service for any unlawful purpose or to solicit unlawful acts",
      "You may not violate any international, federal, provincial, or state regulations or laws",
      "You may not transmit worms, viruses, or any code of a destructive nature",
      "You may not breach or circumvent any security or authentication measures",
      "You may not use our service to harass, abuse, or harm others",
    ],
  },
]

export default function TermsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-6">
            <Scale className="h-12 w-12 mr-4" />
            <h1 className="text-4xl lg:text-5xl font-bold">Terms of Service</h1>
          </div>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Please read these terms carefully before using our website and services.
          </p>
          <p className="text-sm opacity-75 mt-4">Last updated: March 15, 2024</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Introduction */}
        <section className="mb-12">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Agreement to Terms</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  These Terms of Service ("Terms") govern your use of ModernShop's website and services. By accessing or
                  using our website, you agree to be bound by these Terms and our Privacy Policy.
                </p>
                <p>
                  These Terms apply to all visitors, users, and others who access or use our service. If you disagree
                  with any part of these terms, then you may not access our service.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Terms Sections */}
        <div className="space-y-8 mb-12">
          {termsSections.map((section, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <section.icon className="h-5 w-5 text-blue-600" />
                  </div>
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {section.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Terms */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2 text-blue-600" />
                Intellectual Property
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-gray-600 text-sm">
                <p>
                  All content on this website, including text, graphics, logos, images, and software, is the property of
                  ModernShop or its content suppliers and is protected by copyright laws.
                </p>
                <p>
                  You may not reproduce, distribute, or create derivative works from our content without express written
                  permission.
                </p>
                <p>Our trademarks and trade names may not be used without our prior written consent.</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="h-5 w-5 mr-2 text-blue-600" />
                Limitation of Liability
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-gray-600 text-sm">
                <p>
                  ModernShop shall not be liable for any indirect, incidental, special, consequential, or punitive
                  damages resulting from your use of our service.
                </p>
                <p>
                  Our total liability to you for any damages shall not exceed the amount you paid for the specific
                  product or service.
                </p>
                <p>Some jurisdictions do not allow the exclusion of certain warranties or damages.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Warranty and Returns */}
        <section className="mb-12">
          <Card className="bg-yellow-50 border-yellow-200">
            <CardHeader>
              <CardTitle className="text-2xl">Product Warranties and Returns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-gray-600">
                <p>
                  We strive to provide accurate product descriptions and high-quality items. However, we make no
                  warranties about the completeness, reliability, or accuracy of product information.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Product Warranties</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Manufacturer warranties apply where applicable</li>
                      <li>• We are not responsible for manufacturer defects</li>
                      <li>• Extended warranties available for select items</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Return Policy</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• 30-day return window for most items</li>
                      <li>• Items must be in original condition</li>
                      <li>• Some items are non-returnable</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Governing Law */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Governing Law and Disputes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-gray-600">
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of the State of New York,
                  without regard to its conflict of law provisions.
                </p>
                <p>
                  Any disputes arising from these Terms or your use of our service shall be resolved through binding
                  arbitration in accordance with the rules of the American Arbitration Association.
                </p>
                <p>
                  You agree to waive any right to a jury trial and to participate in class action lawsuits against
                  ModernShop.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Contact Information */}
        <section>
          <Card className="bg-gray-50">
            <CardHeader>
              <CardTitle className="text-2xl">Questions About These Terms</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-gray-600">
                <p>If you have any questions about these Terms of Service, please contact us:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Email</h4>
                    <p>legal@modernshop.com</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Phone</h4>
                    <p>+1 (555) 123-4567</p>
                  </div>
                  <div className="md:col-span-2">
                    <h4 className="font-semibold text-gray-900 mb-2">Mail</h4>
                    <p>
                      ModernShop Legal Department
                      <br />
                      123 Commerce Street
                      <br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
