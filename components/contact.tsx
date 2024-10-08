'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Phone, Mail, MapPin, Clock, MessageSquare, Calendar } from "lucide-react"

export function ContactUs() {
  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    // Here you would typically handle the form submission, e.g., sending data to a server
    setFormSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-background mt-16">
      <main className="container mx-auto px-4 py-12">
        <section className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Contact Welthy Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We&apos;re here to assist you with all your financial document needs. Choose your preferred method of contact, and our expert team will be glad to help you.
          </p>
        </section>

        <section className="mb-20">
          <div className="grid md:grid-cols-2 gap-12">
            <Card>
              <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
                <CardDescription>Fill out the form below and we&apos;ll get back to you as soon as possible.</CardDescription>
              </CardHeader>
              <CardContent>
                {formSubmitted ? (
                  <div className="text-center p-6">
                    <h3 className="text-2xl font-semibold mb-4">Thank You for Contacting Us!</h3>
                    <p className="text-muted-foreground">We&apos;ve received your message and will respond shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="service">Service Interested In</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="personal">Personal Finance Documents</SelectItem>
                          <SelectItem value="mortgage">Mortgage Documents</SelectItem>
                          <SelectItem value="car">Car Finance Documents</SelectItem>
                          <SelectItem value="credit">Credit Card Documents</SelectItem>
                          <SelectItem value="business">Business Finance Documents</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" required />
                    </div>
                    <div className="space-y-2">
                      <Label>Preferred Contact Method</Label>
                      <RadioGroup defaultValue="email">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="email" id="email-contact" />
                          <Label htmlFor="email-contact">Email</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="phone" id="phone-contact" />
                          <Label htmlFor="phone-contact">Phone</Label>
                        </div>
                      </RadioGroup>
                    </div>
                    <Button type="submit" className="w-full">Send Message</Button>
                  </form>
                )}
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <Phone className="h-5 w-5 text-primary" />
                    <span>+974 1234 5678</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Mail className="h-5 w-5 text-primary" />
                    <span>info@welthyservices.com</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>123 Financial District, Doha, Qatar</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>Mon-Fri: 8:00 AM - 6:00 PM</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Connect</CardTitle>
                  <CardDescription>Choose your preferred way to reach us</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="chat">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="chat">Live Chat</TabsTrigger>
                      <TabsTrigger value="call">Schedule a Call</TabsTrigger>
                    </TabsList>
                    <TabsContent value="chat" className="mt-4">
                      <Button className="w-full">
                        <MessageSquare className="mr-2 h-4 w-4" /> Start Live Chat
                      </Button>
                    </TabsContent>
                    <TabsContent value="call" className="mt-4">
                      <Button className="w-full">
                        <Calendar className="mr-2 h-4 w-4" /> Schedule a Call
                      </Button>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-semibold text-center mb-8">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { question: "What are your typical response times?", answer: "We strive to respond to all inquiries within 24 hours during business days. For urgent matters, please use our live chat feature for immediate assistance." },
              { question: "Do you offer in-person consultations?", answer: "Yes, we offer in-person consultations at our Doha office. These can be scheduled through our online booking system or by calling our office directly." },
              { question: "Are your services available outside of Qatar?", answer: "While we primarily serve clients in Qatar, we can assist with international financial documents. Please contact us for more information about our international services." },
              { question: "How do you ensure the confidentiality of my information?", answer: "We employ state-of-the-art encryption for all digital communications and have strict protocols in place for handling physical documents. All our staff are bound by confidentiality agreements." },
            ].map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="text-center">
          <h2 className="text-3xl font-semibold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our team of financial document experts is ready to assist you. Reach out today and experience our professional service firsthand.
          </p>
          <Button size="lg">
            Contact Us Now
          </Button>
        </section>
      </main>
    </div>
  )
}

