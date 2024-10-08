'use client'

import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CheckCircle, FileText, Shield, Clock, ArrowRight, Wallet, PiggyBank, TrendingUp, CreditCard, Landmark, BarChart } from 'lucide-react'

export function PersonalFinanceDocumentsComponent() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <section className="text-center mb-12 mt-16">
          <h1 className="text-4xl font-bold mb-4">Personal Finance Document Services</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Expertly prepared and cleared personal finance documents to support your financial goals. We ensure accuracy, compliance, and confidentiality for all your personal financial needs.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-center mb-8">Our Personal Finance Document Services</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <Wallet className="h-8 w-8 mb-4 text-primary" />, title: "Budgeting Documents", description: "Detailed income and expense tracking sheets, customized budget plans, and financial goal setting documents." },
              { icon: <PiggyBank className="h-8 w-8 mb-4 text-primary" />, title: "Savings Plans", description: "Comprehensive savings strategy documents, emergency fund planning, and long-term savings goal worksheets." },
              { icon: <TrendingUp className="h-8 w-8 mb-4 text-primary" />, title: "Investment Portfolio Documents", description: "Asset allocation plans, investment tracking sheets, and risk assessment documents." },
              { icon: <CreditCard className="h-8 w-8 mb-4 text-primary" />, title: "Debt Management Plans", description: "Debt consolidation strategies, repayment schedules, and credit improvement plan documents." },
              { icon: <Landmark className="h-8 w-8 mb-4 text-primary" />, title: "Tax Planning Documents", description: "Tax estimation worksheets, deduction tracking forms, and tax-efficient investment strategy documents." },
              { icon: <BarChart className="h-8 w-8 mb-4 text-primary" />, title: "Financial Reports", description: "Personalized net worth statements, cash flow reports, and financial progress tracking documents." },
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
          <h2 className="text-3xl font-semibold text-center mb-8">Why Choose Our Personal Finance Document Services?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <CheckCircle className="h-10 w-10 text-primary" />, title: "Precision and Accuracy", description: "Our expert team ensures error-free document preparation and meticulous attention to detail." },
              { icon: <Shield className="h-10 w-10 text-primary" />, title: "Strict Confidentiality", description: "Your personal financial information is protected with advanced security measures and protocols." },
              { icon: <Clock className="h-10 w-10 text-primary" />, title: "Timely Delivery", description: "We provide quick turnaround times without compromising on quality or accuracy." },
              { icon: <FileText className="h-10 w-10 text-primary" />, title: "Customized Solutions", description: "Our documents are tailored to your unique financial situation and goals." },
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
          <h2 className="text-3xl font-semibold text-center mb-8">Our Personal Finance Document Process</h2>
          <div className="max-w-3xl mx-auto">
            <ol className="relative border-l border-gray-200 dark:border-gray-700">
              {[
                { title: "Initial Consultation", description: "We discuss your financial goals, current situation, and specific document needs." },
                { title: "Information Gathering", description: "We collect all necessary financial data and documents from you." },
                { title: "Document Preparation", description: "Our experts create customized financial documents tailored to your needs." },
                { title: "Review and Refinement", description: "We review the documents with you and make any necessary adjustments." },
                { title: "Final Document Delivery", description: "You receive your completed, professional personal finance documents." },
                { title: "Follow-up Support", description: "We provide ongoing support to help you understand and utilize your documents effectively." },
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
          <h2 className="text-3xl font-semibold mb-4">Ready to Optimize Your Personal Finances?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let Welthy Services handle your personal finance documentation with expertise and precision. Contact us today for a personalized consultation and take the first step towards financial clarity.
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
                  question: "How can personal finance documents help me?", 
                  answer: "Personal finance documents provide a clear overview of your financial situation, help you track progress towards your goals, and make informed decisions about budgeting, saving, and investing. They're essential tools for managing your money effectively and planning for the future."
                },
                { 
                  question: "How often should I update my personal finance documents?", 
                  answer: "It's recommended to review and update your personal finance documents at least quarterly. However, major life events such as marriage, having a child, or changing jobs may necessitate more frequent updates to ensure your financial plans remain aligned with your current situation."
                },
                { 
                  question: "Are my financial details kept confidential?", 
                  answer: "Absolutely. We adhere to strict confidentiality protocols and use advanced security measures to protect your personal and financial information. Your privacy and data security are our top priorities."
                },
                { 
                  question: "Can you help with specific financial goals, like saving for a house or retirement?", 
                  answer: "Yes, we can create customized documents and plans for specific financial goals. Whether you're saving for a house, planning for retirement, or working towards any other financial objective, we can develop tailored strategies and documents to support your goals."
                },
                { 
                  question: "Do I need to have financial expertise to use your services?", 
                  answer: "Not at all. Our services are designed to be accessible to everyone, regardless of their level of financial knowledge. We explain everything in clear, understandable terms and provide guidance on how to use and interpret the documents we prepare for you."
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