'use client'

import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  CheckCircle,
  FileText,
  Users,
  Building,
  ArrowRight,
  CreditCard,
  Home,
  Car,
  Wallet,
  
} from 'lucide-react'


export function Homepage() {


  return (
    <div className="min-h-screen bg-background">

      <main className="pt-24 pb-12 px-4 md:px-6 lg:px-8">
        <section className="max-w-5xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold mb-4 leading-tight lg:text-5xl">
            Expert Document Clearance & Typing for Financial Products
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
             Your trusted partner for accurate document preparation and typing services in Qatar. We specialize in clearing and typing documents for various financial products.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/contact">Get Started</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
              <Link href="/services">Explore Our Services</Link>
            </Button>
          </div>
        </section>

        <section className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold text-center mb-8">Why Choose Welthy Services for Document Clearance & Typing?</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <CheckCircle className="h-10 w-10 text-primary" />, title: "Accuracy Guaranteed", description: "Our experts ensure precision in document clearance and typing for financial paperwork" },
              { icon: <FileText className="h-10 w-10 text-primary" />, title: "Confidentiality Assured", description: "We handle your sensitive documents with the utmost care and discretion" },
              { icon: <Users className="h-10 w-10 text-primary" />, title: "Efficient Processing", description: "Experience swift document clearance and typing without compromising on quality" },
              { icon: <Building className="h-10 w-10 text-primary" />, title: "Financial Document Expertise", description: "Specialized knowledge in clearing and typing various financial-related documents" },
            ].map((item, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">{item.icon}</div>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold text-center mb-8">Our Document Clearance & Typing Services for Financial Products</h2>
          <div className="space-y-6">
            {[
              { 
                icon: <FileText className="h-10 w-10 text-primary" />,
                title: "Account Opening Document Services", 
                description: "Comprehensive document clearance and typing for account opening processes.",
                details: [
                  "Precise typing of account opening forms",
                  "Document clearance assistance for identity verification",
                  "Accurate entry of account holder information",
                  "Preparation of necessary documentation for account activation"
                ]
              },
              { 
                icon: <Wallet className="h-10 w-10 text-primary" />,
                title: "Personal Finance Document Services", 
                description: "Accurate clearance and typing of personal finance documents.",
                details: [
                  "Precise typing of personal and financial information",
                  "Document verification and clearance assistance",
                  "Accurate entry of financial details and terms",
                  "Preparation of personal finance application forms as per local requirements"
                ]
              },
              { 
                icon: <Home className="h-10 w-10 text-primary" />,
                title: "Mortgage/Home Document Services", 
                description: "Comprehensive document clearance and typing for mortgage and home financing applications.",
                details: [
                  "Detailed typing of mortgage application forms",
                  "Assistance with document clearance for property valuations",
                  "Accurate entry of financing plans and schedules",
                  "Preparation of required documentation for mortgage processing"
                ]
              },
              { 
                icon: <Car className="h-10 w-10 text-primary" />,
                title: "Car Finance Document Services", 
                description: "Efficient document clearance and typing for car finance applications.",
                details: [
                  "Precise typing of car finance application forms",
                  "Document clearance assistance for vehicle information",
                  "Accurate entry of financing options and payment details",
                  "Preparation of necessary documentation for car finance processing"
                ]
              },
              { 
                icon: <CreditCard className="h-10 w-10 text-primary" />,
                title: "Credit Card Document Services", 
                description: "Thorough document clearance and typing for credit card applications.",
                details: [
                  "Meticulous typing of credit card application forms",
                  "Assistance with document clearance for credit information",
                  "Accurate entry of applicant details and preferences",
                  "Preparation of supporting documents for credit card applications"
                ]
              },
            ].map((service, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    {service.icon}
                    <CardTitle>{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">{service.description}</p>
                  <Accordion type="single" collapsible>
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Service Details</AccordionTrigger>
                      <AccordionContent>
                        <ul className="list-disc pl-5 space-y-2">
                          {service.details.map((detail, idx) => (
                            <li key={idx}>{detail}</li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild>
              <Link href="/services">
                View All Document Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="max-w-5xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold text-center mb-8">Our Document Clearance & Typing Expertise</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Specialized Document Professionals</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Our team comprises experts specialized in document clearance and typing for financial paperwork. With extensive experience in handling a wide range of financial documents, we ensure accuracy and compliance with local requirements. Our professionals stay updated with the latest document processing standards in Qatar.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Advanced Document Processing Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <p>We utilize modern document processing software and tools to ensure the highest level of accuracy and efficiency in our clearance and typing services. Our technology allows us to handle complex document requirements with precision, while maintaining strict confidentiality protocols to protect sensitive information.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-semibold mb-4">Ready to Streamline Your Financial Document Process?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let Welthy Services handle your document clearance and typing needs for financial products with precision and confidentiality. Contact us today for a tailored quote and experience our expert services.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">Get a Free Consultation</Link>
          </Button>
        </section>
      </main>


    </div>
  )
}