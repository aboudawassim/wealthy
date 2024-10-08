'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Award, BarChart, BookOpen, Building, CheckCircle, Clock, Globe, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function About() {
  return (
    <div className="min-h-screen bg-background mt-16">
      <main className="container mx-auto px-4 py-12">
        <section className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">About Welthy Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Pioneering excellence in financial document services since 2023. We combine expertise, technology, and unwavering commitment to deliver unparalleled solutions for our clients.
          </p>
        </section>

        <section className="mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-semibold mb-6">Our Journey</h2>
              <p className="text-lg mb-4">
                Founded in 2023, Welthy Services has grown from a small team of financial experts to a leading provider of comprehensive document services for the finance industry in Qatar.
              </p>
              <p className="text-lg mb-4">
                Our journey has been marked by continuous innovation, unwavering commitment to excellence, and a deep understanding of the evolving needs of our clients in the financial sector.
              </p>
              <p className="text-lg">
                Today, we stand as a trusted partner for individuals and institutions, offering a wide range of specialized document services that streamline financial processes and ensure compliance with the highest standards.
              </p>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/WelthyOffice.jpg?height=400&width=600"
                alt="Welthy Services Office"
                layout="fill"
                objectFit="cover"
              />
            </div>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-semibold text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <CheckCircle className="h-10 w-10 text-primary" />, title: "Integrity", description: "We uphold the highest standards of honesty and ethical conduct in all our dealings." },
              { icon: <Clock className="h-10 w-10 text-primary" />, title: "Efficiency", description: "We strive to deliver swift and accurate services, respecting our clients' time and resources." },
              { icon: <Users className="h-10 w-10 text-primary" />, title: "Client-Centric", description: "Our clients' success is our priority. We tailor our services to meet their unique needs." },
              { icon: <BookOpen className="h-10 w-10 text-primary" />, title: "Expertise", description: "We continuously enhance our knowledge to stay at the forefront of financial document services." },
              { icon: <Globe className="h-10 w-10 text-primary" />, title: "Innovation", description: "We embrace cutting-edge technologies to improve our services and processes." },
              { icon: <Building className="h-10 w-10 text-primary" />, title: "Compliance", description: "We ensure strict adherence to all relevant laws, regulations, and industry standards." },
            ].map((value, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">{value.icon}</div>
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-semibold text-center mb-12">Our Expertise</h2>
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-5">
              <TabsTrigger value="personal">Personal Finance</TabsTrigger>
              <TabsTrigger value="mortgage">Mortgage</TabsTrigger>
              <TabsTrigger value="car">Car Finance</TabsTrigger>
              <TabsTrigger value="credit">Credit Cards</TabsTrigger>
              <TabsTrigger value="business">Business Finance</TabsTrigger>
            </TabsList>
            <TabsContent value="personal">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Finance Document Services</CardTitle>
                  <CardDescription>Comprehensive solutions for individual financial needs</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Our personal finance document services cover a wide range of needs, including:</p>
                  <ul className="list-disc pl-6 mt-2">
                    <li>Loan application processing</li>
                    <li>Financial statement preparation</li>
                    <li>Budget planning documentation</li>
                    <li>Tax document organization</li>
                    <li>Retirement planning paperwork</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="mortgage">
              <Card>
                <CardHeader>
                  <CardTitle>Mortgage Document Services</CardTitle>
                  <CardDescription>Streamlining the home buying process</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Our mortgage document services include:</p>
                  <ul className="list-disc pl-6 mt-2">
                    <li>Mortgage application processing</li>
                    <li>Property valuation report preparation</li>
                    <li>Title deed documentation</li>
                    <li>Loan estimate and closing disclosure forms</li>
                    <li>Refinancing paperwork</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="car">
              <Card>
                <CardHeader>
                  <CardTitle>Car Finance Document Services</CardTitle>
                  <CardDescription>Accelerating your vehicle purchase journey</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Our car finance document services cover:</p>
                  <ul className="list-disc pl-6 mt-2">
                    <li>Auto loan application processing</li>
                    <li>Vehicle history report documentation</li>
                    <li>Insurance paperwork</li>
                    <li>Lease agreement preparation</li>
                    <li>Title transfer documentation</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="credit">
              <Card>
                <CardHeader>
                  <CardTitle>Credit Card Document Services</CardTitle>
                  <CardDescription>Simplifying credit card applications and management</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Our credit card document services include:</p>
                  <ul className="list-disc pl-6 mt-2">
                    <li>Credit card application processing</li>
                    <li>Credit report analysis and documentation</li>
                    <li>Balance transfer paperwork</li>
                    <li>Reward program enrollment forms</li>
                    <li>Dispute resolution documentation</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="business">
              <Card>
                <CardHeader>
                  <CardTitle>Business Finance Document Services</CardTitle>
                  <CardDescription>Supporting your business growth</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Our business finance document services cover:</p>
                  <ul className="list-disc pl-6 mt-2">
                    <li>Business loan application processing</li>
                    <li>Financial projection preparation</li>
                    <li>Business plan documentation</li>
                    <li>Cash flow statement creation</li>
                    <li>Investor pitch deck preparation</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-semibold text-center mb-12">Our Achievements</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: <Users className="h-10 w-10 text-primary" />, number: "10,000+", label: "Satisfied Clients" },
              { icon: <BarChart className="h-10 w-10 text-primary" />, number: "500,000+", label: "Documents Processed" },
              { icon: <Award className="h-10 w-10 text-primary" />, number: "15+", label: "Industry Awards" },
              { icon: <Building className="h-10 w-10 text-primary" />, number: "50+", label: "Financial Institution Partners" },
            ].map((achievement, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">{achievement.icon}</div>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold mb-2">{achievement.number}</p>
                  <p className="text-lg text-muted-foreground">{achievement.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="text-center mb-20">
          <h2 className="text-3xl font-semibold mb-6">Ready to Experience Our Expertise?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let Welthy Services streamline your financial document processes with our professional and comprehensive services.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">Contact Us Today</Link>
          </Button>
        </section>
      </main>
    </div>
  )
}