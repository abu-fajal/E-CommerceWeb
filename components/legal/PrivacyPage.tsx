import { Shield, Eye, Lock, Users, Globe, Mail } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const privacySections = [
  {
    title: "Information We Collect",
    icon: Eye,
    content: [
      "Personal information you provide when creating an account (name, email, phone number)",
      "Billing and shipping addresses for order processing",
      "Payment information (processed securely through third-party providers)",
      "Order history and purchase preferences",
      "Website usage data and cookies for improving user experience",
      "Customer service communications and feedback",
    ],
  },
  {
    title: "How We Use Your Information",
    icon: Users,
    content: [
      "Process and fulfill your orders",
      "Communicate about your orders and account",
      "Provide customer support and respond to inquiries",
      "Send marketing communications (with your consent)",
      "Improve our website and services",
      "Prevent fraud and ensure security",
      "Comply with legal obligations",
    ],
  },
  {
    title: "Information Sharing",
    icon: Globe,
    content: [
      "We do not sell, rent, or trade your personal information to third parties",
      "We may share information with service providers who help us operate our business",
      "Payment processors for secure transaction processing",
      "Shipping companies for order delivery",
      "Marketing platforms for email communications (with your consent)",
      "Legal authorities when required by law or to protect our rights",
    ],
  },
  {
    title: "Data Security",
    icon: Lock,
    content: [
      "We use industry-standard SSL encryption for all data transmission",
      "Payment information is processed through PCI-compliant payment processors",
      "Regular security audits and updates to protect against threats",
      "Access to personal information is limited to authorized personnel only",
      "Secure data centers with physical and digital security measures",
      "Regular backups and disaster recovery procedures",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-12 w-12 mr-4" />
            <h1 className="text-4xl lg:text-5xl font-bold">Privacy Policy</h1>
          </div>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Your privacy is important to us. Learn how we collect, use, and protect your personal information.
          </p>
          <p className="text-sm opacity-75 mt-4">Last updated: March 15, 2024</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Introduction */}
        <section className="mb-12">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to Your Privacy</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  At ModernShop, we are committed to protecting your privacy and ensuring the security of your personal
                  information. This Privacy Policy explains how we collect, use, disclose, and safeguard your
                  information when you visit our website or make a purchase from us.
                </p>
                <p>
                  By using our website and services, you consent to the collection and use of your information as
                  described in this Privacy Policy. If you do not agree with our policies and practices, please do not
                  use our services.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Privacy Sections */}
        <div className="space-y-8 mb-12">
          {privacySections.map((section, index) => (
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

        {/* Your Rights */}
        <section className="mb-12">
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center">
                <Users className="h-6 w-6 mr-3 text-blue-600" />
                Your Rights and Choices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Access and Update</h3>
                  <p className="text-gray-600 text-sm">
                    You can access and update your personal information by logging into your account or contacting our
                    customer service team.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Marketing Communications</h3>
                  <p className="text-gray-600 text-sm">
                    You can opt out of marketing emails at any time by clicking the unsubscribe link in our emails or
                    updating your preferences in your account.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Data Deletion</h3>
                  <p className="text-gray-600 text-sm">
                    You can request deletion of your personal information, subject to certain legal and business
                    requirements.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Data Portability</h3>
                  <p className="text-gray-600 text-sm">
                    You can request a copy of your personal information in a structured, machine-readable format.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Cookies */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Cookies and Tracking Technologies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-gray-600">
                <p>
                  We use cookies and similar tracking technologies to enhance your browsing experience, analyze website
                  traffic, and personalize content. Cookies are small data files stored on your device.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Essential Cookies</h4>
                    <p className="text-sm">Required for basic website functionality and cannot be disabled.</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Analytics Cookies</h4>
                    <p className="text-sm">Help us understand how visitors interact with our website.</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Marketing Cookies</h4>
                    <p className="text-sm">
                      Used to deliver personalized advertisements and track campaign effectiveness.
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
              <CardTitle className="text-2xl flex items-center">
                <Mail className="h-6 w-6 mr-3" />
                Contact Us About Privacy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-gray-600">
                <p>If you have any questions about this Privacy Policy or our privacy practices, please contact us:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Email</h4>
                    <p>privacy@modernshop.com</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Phone</h4>
                    <p>+1 (555) 123-4567</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Mail</h4>
                    <p>
                      ModernShop Privacy Team
                      <br />
                      123 Commerce Street
                      <br />
                      New York, NY 10001
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Response Time</h4>
                    <p>We will respond to privacy inquiries within 30 days.</p>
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
