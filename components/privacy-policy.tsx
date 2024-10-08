'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, Lock, Shield } from "lucide-react"

export function PrivacyPolicyComponent() {
  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Privacy Policy: The Welthy Way</h1>
        
        <Alert className="mb-8 bg-[#fde9e7]">
        <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Friendly Privacy Reminder</AlertTitle>
          <AlertDescription>
            We take your privacy seriously, even if we don&apos;t take ourselves too seriously. This policy is no joke, though – it&apos;s the real deal, sprinkled with a bit of Welthy charm!
          </AlertDescription>
        </Alert>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Welcome to the Welthy Privacy Palace!</CardTitle>
            <CardDescription>Where your data is treated like royalty (minus the drama)</CardDescription>
          </CardHeader>
          <CardContent>
            <p>At Welthy Services, we believe your data deserves the five-star treatment. We&apos;re not just talking about a mint on the pillow – we&apos;re talking Fort Knox levels of protection, with a side of witty banter.</p>
          </CardContent>
        </Card>

        <ScrollArea className="h-[400px] rounded-md border p-4 mb-8">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>1. The &quot;What We Collect&quot; Treasure Chest</AccordionTrigger>
              <AccordionContent>
                <p>We collect information you provide, like your name, contact details, and financial information. Don&apos;t worry, we&apos;re not hoarding it like dragons – we just need it to provide our stellar services. We also collect some technical data, like your IP address and browser type. Think of it as our digital handshake.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>2. The &quot;How We Use It&quot; Magic Show</AccordionTrigger>
              <AccordionContent>
                <p>We use your information to provide our services, improve our offerings, and communicate with you. It&apos;s like turning your data into a beautiful financial document – ta-da! We also use it for legal and security purposes, because even magicians have to follow the rules.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>3. The &quot;Sharing is Caring (But Not Really)&quot; Policy</AccordionTrigger>
              <AccordionContent>
                <p>We don&apos;t sell your data. Period. We might share it with service providers who help us run our business, but they&apos;re bound by strict confidentiality agreements. Think of them as our trusted sidekicks in the quest to protect your privacy.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>4. The &quot;Your Rights&quot; Superhero Cape</AccordionTrigger>
              <AccordionContent>
                <p>You have the right to access, correct, or delete your personal data. It&apos;s like having a superpower, but for your information. Just remember, with great power comes great responsibility (and a few forms to fill out).</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>5. The &quot;Security&quot; Fort Knox</AccordionTrigger>
              <AccordionContent>
                <p>We use industry-standard security measures to protect your data. It&apos;s like we&apos;ve got a team of ninja guards watching over your information 24/7. They&apos;re very stealthy – you won&apos;t see them, but they&apos;re always there.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger>6. The &quot;Changes Happen&quot; Time Machine</AccordionTrigger>
              <AccordionContent>
                <p>We may update this policy from time to time. It&apos;s not because we&apos;re fickle – we just like to stay current, like your favorite news feed. We&apos;ll let you know when we make changes, so you&apos;re not caught in a time warp.</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </ScrollArea>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="mr-2" />
              The Serious Bit (Because Privacy is No Joke)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>While we&apos;ve had our fun, it&apos;s crucial to understand that this Privacy Policy is a legally binding document that outlines how Welthy Services handles your personal information. We are committed to protecting your privacy and complying with all applicable data protection laws in Qatar. By using our services, you agree to the collection and use of information as described in this policy.</p>
          </CardContent>
        </Card>

        <Tabs defaultValue="collect" className="mb-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="collect">We Collect</TabsTrigger>
            <TabsTrigger value="protect">We Protect</TabsTrigger>
            <TabsTrigger value="respect">We Respect</TabsTrigger>
          </TabsList>
          <TabsContent value="collect">
            <Card>
              <CardHeader>
                <CardTitle>What We Collect</CardTitle>
                <CardDescription>The data we gather (not for our scrapbook)</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Personal information (name, email, phone number)</li>
                  <li>Financial information (as required for our services)</li>
                  <li>Technical data (IP address, browser type)</li>
                  <li>Usage data (how you interact with our services)</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="protect">
            <Card>
              <CardHeader>
                <CardTitle>How We Protect</CardTitle>
                <CardDescription>Our data security measures (no tin foil hats required)</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Encryption of sensitive data</li>
                  <li>Regular security audits</li>
                  <li>Strict access controls</li>
                  <li>Employee training on data protection</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="respect">
            <Card>
              <CardHeader>
                <CardTitle>How We Respect Your Rights</CardTitle>
                <CardDescription>Your data, your rules (within reason)</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Right to access your personal data</li>
                  <li>Right to correct inaccurate information</li>
                  <li>Right to delete your data (with some exceptions)</li>
                  <li>Right to object to certain data processing</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="text-center">
          <p className="text-lg font-semibold mb-4">By using our services, you&apos;re agreeing to this privacy policy. It&apos;s like a pinky promise, but more official.</p>
          <Lock className="h-12 w-12 mx-auto text-primary" />
          <p className="mt-4 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  )
}