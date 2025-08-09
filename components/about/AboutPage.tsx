import Image from "next/image"
import { Users, Award, Globe, Heart, Shield, Truck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  { label: "Happy Customers", value: "50K+", icon: Users },
  { label: "Products Sold", value: "1M+", icon: Award },
  { label: "Countries Served", value: "25+", icon: Globe },
  { label: "Years of Experience", value: "10+", icon: Heart },
]

const values = [
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "We ensure every product meets our high standards before reaching you.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick and reliable shipping to get your orders to you as soon as possible.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description: "Your satisfaction is our priority. We're here to help every step of the way.",
  },
  {
    icon: Award,
    title: "Best Prices",
    description: "Competitive pricing without compromising on quality or service.",
  },
]

const team = [
  {
    name: "Sarah Johnson",
    role: "CEO & Founder",
    image: "/team-sarah.png",
    bio: "Passionate about creating exceptional shopping experiences.",
  },
  {
    name: "Michael Chen",
    role: "CTO",
    image: "/team-michael.png",
    bio: "Leading our technology initiatives and innovation.",
  },
  {
    name: "Emily Davis",
    role: "Head of Customer Success",
    image: "/team-emily.png",
    bio: "Ensuring every customer has an amazing experience.",
  },
  {
    name: "David Wilson",
    role: "Head of Operations",
    image: "/team-david.png",
    bio: "Managing our supply chain and logistics operations.",
  },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">About ModernShop</h1>
            <p className="text-xl opacity-90 leading-relaxed">
              We're passionate about bringing you the best products at unbeatable prices, with exceptional service that
              exceeds your expectations every time.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <stat.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2014, ModernShop started as a small family business with a simple mission: to make quality
                  products accessible to everyone. What began in a garage has grown into a trusted e-commerce platform
                  serving customers worldwide.
                </p>
                <p>
                  We believe that shopping should be enjoyable, convenient, and trustworthy. That's why we've built our
                  platform with cutting-edge technology, partnered with reliable suppliers, and assembled a team of
                  dedicated professionals who share our vision.
                </p>
                <p>
                  Today, we're proud to offer thousands of products across multiple categories, backed by our commitment
                  to quality, affordability, and exceptional customer service.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/about-story-image.png"
                alt="Our Story"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape the experience we create for our customers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <value.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The passionate people behind ModernShop who work tirelessly to bring you the best shopping experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Our Mission</h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
            To democratize access to quality products by creating an inclusive, innovative, and sustainable e-commerce
            platform that connects customers with the products they love, while supporting businesses and communities
            worldwide.
          </p>
        </div>
      </section>
    </div>
  )
}
