'use client'

import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CheckCircle, FileText, Shield, Clock, ArrowRight, CreditCard, Calculator, Percent, FileSearch, ClipboardCheck, UserCheck } from 'lucide-react'

export function CreditCardDocumentsComponent() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <section className="text-center mb-12 mt-16">
          <h1 className="text-4xl font-bold mb-4">Credit Card Document Services</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Expert document preparation and clearance services for all your credit card needs. We ensure accuracy, compliance, and efficiency to streamline your credit card application process.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-center mb-8">Our Credit Card Document Services</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <CreditCard className="h-8 w-8 mb-4 text-primary" />, title: "Credit Card Applications", description: "Precise completion of credit card application forms, ensuring all required information is accurately filled." },
              { icon: <Calculator className="h-8 w-8 mb-4 text-primary" />, title: "Financial Statement Preparation", description: "Detailed compilation of income statements, asset declarations, and other financial documents required for credit card applications." },
              { icon: <Percent className="h-8 w-8 mb-4 text-primary" />, title: "Interest Rate Comparison Sheets", description: "Creation of comprehensive interest rate and reward program comparison documents to help you choose the best credit card." },
              { icon: <FileSearch className="h-8 w-8 mb-4 text-primary" />, title: "Credit Report Review", description: "Assistance in obtaining and reviewing your credit report to ensure accuracy before applying for a credit card." },
              { icon: <ClipboardCheck className="h-8 w-8 mb-4 text-primary" />, title: "Terms and Conditions Review", description: "Thorough review and explanation of credit card terms and conditions to ensure you understand all aspects of the agreement." },
              { icon: <UserCheck className="h-8 w-8 mb-4 text-primary" />, title: "Identity Verification Documents", description: "Preparation of all necessary identity verification documents required for credit card applications." },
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
          <h2 className="text-3xl font-semibold text-center mb-8">Why Choose Our Credit Card Document Services?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <CheckCircle className="h-10 w-10 text-primary" />, title: "Unmatched Accuracy", description: "Our expert team ensures error-free document preparation, reducing delays in your credit card application process." },
              { icon: <Shield className="h-10 w-10 text-primary" />, title: "Data Security", description: "Your sensitive financial information is protected with state-of-the-art security measures." },
              { icon: <Clock className="h-10 w-10 text-primary" />, title: "Rapid Turnaround", description: "We provide quick processing times to expedite your credit card application." },
              { icon: <FileText className="h-10 w-10 text-primary" />, title: "Regulatory Compliance", description: "We stay up-to-date with all local and international credit card regulations." },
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
          <h2 className="text-3xl font-semibold text-center mb-8">Our Credit Card Document Process</h2>
          <div className="max-w-3xl mx-auto">
            <ol className="relative border-l border-gray-200 dark:border-gray-700">
              {[
                { title: "Initial Consultation", description: "We discuss your credit card needs and preferences to determine the best options for you." },
                { title: "Document Checklist", description: "We provide a comprehensive checklist of required documents for your credit card application." },
                { title: "Information Gathering", description: "We assist you in collecting all necessary financial and personal information." },
                { title: "Document Preparation", description: "Our experts meticulously prepare and fill out all required credit card application documents." },
                { title: "Review and Verification", description: "We conduct a thorough review to ensure all documents are accurate and complete." },
                { title: "Final Package Assembly", description: "We compile all documents into a well-organized package ready for submission to the credit card issuer." },
              ].map((step, index) => (
                <li key={index} className="mb-10 ml-6">
<span className="absolute flex items-center justify-center w-8 h-8 bg-[#F1B300] rounded-[50%] -left-4 ring-4 ring-background text-[#ffffff]">                    {index + 1}
                  </span>
                  <h3 className="font-semibold text-lg mb-1">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="text-center mb-16">
          <h2 className="text-3xl font-semibold mb-4">Ready to Streamline Your Credit Card Application?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let Welthy Services handle your credit card documentation with expertise and precision. Contact us today for a personalized consultation and take the first step towards your new credit card.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-center mb-8">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {[
                { 
                  question: "What types of credit card documents do you handle?", 
                  answer: "We handle a wide range of credit card documents including application forms, financial statements, proof of income, bank statements, identity verification documents, and credit reports. Our services cover documentation for various types of credit cards including rewards cards, balance transfer cards, and secured credit cards."
                },
                { 
                  question: "How long does the credit card document preparation process usually take?", 
                  answer: "The timeline can vary depending on the complexity of your credit card application and the required documentation. However, we typically complete most document preparations within 1-2 business days. We always strive to work within your timeline and can expedite the process if needed."
                },
                { 
                  question: "Can you help with credit card balance transfer documentation?", 
                  answer: "Yes, we assist with all types of credit card-related documentation, including balance transfers. Our experts can help prepare the necessary documents for transferring balances from existing credit cards to a new card, potentially helping you secure better interest rates or more favorable terms."
                },
                { 
                  question: "How do you ensure the accuracy of the financial information in the documents?", 
                  answer: "We have a rigorous multi-step verification process. First, we carefully review all the information provided. Then, we cross-check this against supporting documents. Finally, we use advanced software to perform calculations and detect any inconsistencies. Our team of experts also conducts a final review before the documents are finalized."
                },
                { 
                  question: "Do you provide guidance on which credit card is best for my financial situation?", 
                  answer: "While we don't provide financial advice, we can offer information on different credit card options based on your financial situation. We prepare detailed comparison sheets that outline the features, benefits, and terms of various credit cards, allowing you to make an informed decision. We recommend consulting with a financial advisor for personalized advice on choosing the best credit card for your needs."
                },
              ].map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
    </div>
  )
}