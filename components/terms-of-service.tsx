'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { AlertTriangle, Shield, ThumbsUp } from "lucide-react"

export function TermsOfServiceComponent() {
  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Terms of Service: The Welthy Way</h1>
        
        <Alert className="mb-8 bg-[#fde9e7]">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Friendly Disclaimer</AlertTitle>
          <AlertDescription>
            This isn&apos;t your average, boring legal document. We&apos;ve tried to keep things light and fun, but remember: these terms are still a serious agreement between us. If you&apos;re looking for a laugh, try a comedy club instead!
          </AlertDescription>
        </Alert>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Welcome to the Welthy Club!</CardTitle>
            <CardDescription>Where financial documents meet fun (yes, really)</CardDescription>
          </CardHeader>
          <CardContent>
            <p>By using our services, you&apos;re joining an exclusive club of people who actually enjoy dealing with financial paperwork. Okay, maybe &quot;enjoy&quot; is a strong word, but you get the idea. Just remember, membership has its privileges... and its responsibilities!</p>
          </CardContent>
        </Card>

        <ScrollArea className="h-[400px] rounded-md border p-4 mb-8">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>1. The &quot;You Promise, We Promise&quot; Dance</AccordionTrigger>
              <AccordionContent>
                <p>You promise to provide accurate information and follow our guidelines. In return, we promise to do our best to make your financial documents shine brighter than a freshly minted coin. It&apos;s a beautiful partnership, really.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>2. The &quot;Please Don&apos;t&quot; List</AccordionTrigger>
              <AccordionContent>
                <p>Please don&apos;t use our services for anything illegal, harmful, or just plain mean. We&apos;re here to help with financial documents, not to assist in your quest for world domination. Save that for your hobby time.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>3. The &quot;Oops, We Goofed&quot; Clause</AccordionTrigger>
              <AccordionContent>
                <p>We strive for perfection, but we&apos;re human (last time we checked). If we make a mistake, we&apos;ll do our best to fix it. Just don&apos;t expect us to move mountains or change the laws of physics. We&apos;re document experts, not magicians.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>4. The &quot;Your Stuff is Your Stuff&quot; Promise</AccordionTrigger>
              <AccordionContent>
                <p>We respect your privacy like a cat respects a closed door. Your information is yours, and we won&apos;t share it unless you ask us to (or unless the law says we absolutely have to, in which case we&apos;ll be very dramatic about it).</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>5. The &quot;Changes Happen&quot; Reality</AccordionTrigger>
              <AccordionContent>
                <p>We might update these terms from time to time. It&apos;s not because we&apos;re indecisive; we just like to keep things fresh. We&apos;ll let you know when we do, so you&apos;re not caught off guard like a fish out of water.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger>6. The &quot;Let&apos;s Talk It Out&quot; Approach</AccordionTrigger>
              <AccordionContent>
                <p>If there&apos;s a dispute, let&apos;s handle it like adults. No duels at dawn or dance-offs (unless you insist). We&apos;ll follow the dispute resolution procedures set out by Qatar&apos;s laws, because we&apos;re law-abiding citizens who also happen to love a good, fair resolution.</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </ScrollArea>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="mr-2" />
              The Serious Bit (Because Lawyers Insist)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>While we&apos;ve had our fun, it&apos;s important to note that these Terms of Service constitute a legally binding agreement between you and Welthy Services. By using our services, you agree to comply with these terms and all applicable laws and regulations of Qatar. We reserve the right to terminate services for any user who violates these terms or engages in unlawful activities.</p>
          </CardContent>
        </Card>

        <div className="text-center">
          <p className="text-lg font-semibold mb-4">By using our services, you&apos;re agreeing to these terms. It&apos;s like a virtual handshake, but with less risk of germs.</p>
          <ThumbsUp className="h-12 w-12 mx-auto text-primary" />
          <p className="mt-4 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  )
}