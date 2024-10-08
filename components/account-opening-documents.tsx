'use client'

import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, FileText, Shield, Clock, ArrowRight, User, Building, Briefcase, CreditCard } from 'lucide-react'

export function AccountOpeningDocumentsComponent() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <section className="text-center mb-12 mt-16">
          <h1 className="text-4xl font-bold mb-4">
            Account Opening Document Services
            </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Streamline your account opening process with our expert document clearance and typing services. We ensure accuracy, compliance, and efficiency for all types of financial accounts.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-center mb-8">Our Account Opening Services</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <User className="h-8 w-8 mb-4 text-primary" />, title: "Personal Accounts", description: "Comprehensive document preparation for individual banking accounts, savings accounts, and more." },
              { icon: <Building className="h-8 w-8 mb-4 text-primary" />, title: "Business Accounts", description: "Expert handling of complex documentation for corporate accounts, LLCs, and partnerships." },
              { icon: <Briefcase className="h-8 w-8 mb-4 text-primary" />, title: "Investment Accounts", description: "Meticulous preparation of documents for brokerage accounts, retirement accounts, and mutual funds." },
              { icon: <CreditCard className="h-8 w-8 mb-4 text-primary" />, title: "Credit Accounts", description: "Precise document clearance and typing for credit card applications and line of credit accounts." },
              { icon: <Shield className="h-8 w-8 mb-4 text-primary" />, title: "Trust Accounts", description: "Careful handling of sensitive documentation for trust and fiduciary accounts." },
              { icon: <FileText className="h-8 w-8 mb-4 text-primary" />, title: "Specialized Accounts", description: "Tailored document services for foreign currency accounts, student accounts, and more." },
            ].map((service, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="flex justify-center">{service.icon}</div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-center mb-8">Why Choose Our Account Opening Document Services?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <CheckCircle className="h-10 w-10 text-primary" />, title: "100% Accuracy", description: "Our expert team ensures error-free document preparation and typing." },
              { icon: <Shield className="h-10 w-10 text-primary" />, title: "Data Security", description: "Your sensitive information is protected with state-of-the-art security measures." },
              { icon: <Clock className="h-10 w-10 text-primary" />, title: "Fast Turnaround", description: "Experience quick processing times without compromising on quality." },
              { icon: <FileText className="h-10 w-10 text-primary" />, title: "Regulatory Compliance", description: "We stay up-to-date with all local and international banking regulations." },
            ].map((benefit, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">{benefit.icon}</div>
                  <CardTitle>{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-center mb-8">Our Account Opening Document Process</h2>
          <div className="max-w-3xl mx-auto">
            <ol className="relative border-l border-gray-200 dark:border-gray-700">
              {[
                { title: "Initial Consultation", description: "We discuss your specific account opening needs and requirements." },
                { title: "Document Collection", description: "We provide a checklist and assist in gathering all necessary documents." },
                { title: "Verification & Clearance", description: "Our experts verify and clear all documents for compliance and accuracy." },
                { title: "Data Entry & Typing", description: "We carefully input all required information into the appropriate forms." },
                { title: "Quality Assurance", description: "Each document undergoes a thorough review to ensure perfection." },
                { title: "Submission & Follow-up", description: "We submit the documents and follow up to ensure successful account opening." },
              ].map((step, index) => (
                <li key={index} className="mb-10 ml-6">
<span className="absolute flex items-center justify-center w-8 h-8 bg-[#F1B300] rounded-[50%] -left-4 ring-4 ring-background text-[#ffffff]">{index + 1}
                  </span>
                  <h3 className="font-semibold text-lg mb-1">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="text-center mb-16">
          <h2 className="text-3xl font-semibold mb-4">Ready to Simplify Your Account Opening Process?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let Welthy Services handle your account opening documentation with precision and care. Contact us today for a personalized quote and experience our expert services.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-center mb-8">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              { question: "What types of accounts do you handle documentation for?", answer: "We handle documentation for a wide range of accounts including personal, business, investment, credit, trust, and specialized accounts like foreign currency or student accounts." },
              { question: "How long does the account opening document process typically take?", answer: "The timeline can vary depending on the complexity of the account and the required documentation. However, we strive to complete most document preparations within 2-3 business days." },
              { question: "Is my personal and financial information secure with your service?", answer: "Absolutely. We employ strict security measures and adhere to all data protection regulations to ensure the confidentiality and security of your information." },
              { question: "Can you assist with international account openings?", answer: "Yes, we have experience with international account openings and can assist with the specific documentation requirements for various countries and financial institutions." },
              { question: "What if there are issues with my documentation?", answer: "Our expert team will identify any issues during the verification process and work with you to resolve them promptly, ensuring a smooth account opening experience." },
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
      </main>
    </div>
  )
}