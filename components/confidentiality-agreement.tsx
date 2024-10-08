'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { AlertTriangle, Lock, Shield, UserPlus } from "lucide-react"

export function ConfidentialityAgreementComponent() {
  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Confidentiality Agreement: The Welthy Vault</h1>
        
        <Alert className="mb-8 bg-[#fde9e7]">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Friendly Secrecy Reminder</AlertTitle>
          <AlertDescription>
            This agreement is as serious as a cat&apos;s judgmental stare. We&apos;re keeping things light, but remember, confidentiality is no joke!
          </AlertDescription>
        </Alert>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Welcome to the Circle of Trust!</CardTitle>
            <CardDescription>Where secrets are safer than a dragon&apos;s treasure</CardDescription>
          </CardHeader>
          <CardContent>
            <p>By entering the Welthy Vault, you&apos;re joining an elite group of secret-keepers. Think of it as a super-exclusive club where the first rule is: &quot;You do not talk about Welthy Secrets.&quot; The second rule? You guessed it - &quot;You DO NOT talk about Welthy Secrets!&quot;</p>
          </CardContent>
        </Card>

        <Accordion type="single" collapsible className="w-full mb-8">
          <AccordionItem value="item-1">
            <AccordionTrigger>1. The &quot;Shh, It&apos;s a Secret&quot; Clause</AccordionTrigger>
            <AccordionContent>
              <p>All information shared within the Welthy realm is top-secret. This includes, but is not limited to, client data, financial strategies, and the secret recipe for our office&apos;s legendary coffee. Treat this information like you would treat the location of a buried treasure – keep it to yourself!</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>2. The &quot;No Blabbing&quot; Protocol</AccordionTrigger>
            <AccordionContent>
              <p>You agree not to share, whisper, mime, or interpretive dance any confidential information to unauthorized parties. This includes your pets – we know they&apos;re great listeners, but they can&apos;t be trusted with financial secrets!</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>3. The &quot;Fort Knox of Data&quot; Promise</AccordionTrigger>
            <AccordionContent>
              <p>We protect our data like a mama bear protects her cubs. You agree to follow all our security measures, including but not limited to: using strong passwords (no, &quot;password123&quot; doesn&apos;t count), not leaving sensitive information on sticky notes, and resisting the urge to shout confidential data from rooftops.</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger>4. The &quot;Oops, I Did It Again&quot; Clause</AccordionTrigger>
            <AccordionContent>
              <p>If you accidentally spill the beans (it happens to the best of us), inform us faster than you can say &quot;confidentiality breach.&quot; We promise not to release the hounds... immediately.</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-5">
            <AccordionTrigger>5. The &quot;Even After You&apos;re Gone&quot; Reminder</AccordionTrigger>
            <AccordionContent>
              <p>This agreement sticks to you like gum on a shoe, even after you&apos;ve left Welthy Services. Our secrets are like diamonds – they&apos;re forever.</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="mr-2" />
              The Serious Bit (Because Lawyers Insist)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>While we&apos;ve had our fun, it&apos;s crucial to understand that this Confidentiality Agreement is a legally binding document. By agreeing to these terms, you commit to protecting the confidential information of Welthy Services and its clients in accordance with the laws of Qatar. Breach of this agreement may result in legal action and potential penalties.</p>
          </CardContent>
        </Card>

        <Tabs defaultValue="do" className="mb-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="do">Do&apos;s</TabsTrigger>
            <TabsTrigger value="dont">Don&apos;ts</TabsTrigger>
          </TabsList>
          <TabsContent value="do">
            <Card>
              <CardHeader>
                <CardTitle>The Do&apos;s</CardTitle>
                <CardDescription>Your mission, should you choose to accept it</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Keep all information locked up tighter than a miser&apos;s wallet</li>
                  <li>Report any suspicious activity faster than a cheetah on caffeine</li>
                  <li>Shred sensitive documents like you&apos;re in a confetti-making competition</li>
                  <li>Treat every day like it&apos;s &quot;Take Your Secrets to Work Day&quot;</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="dont">
            <Card>
              <CardHeader>
                <CardTitle>The Don&apos;ts</CardTitle>
                <CardDescription>Avoid these like a vampire avoids garlic</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Don&apos;t use confidential info as small talk at parties (no matter how boring the party is)</li>
                  <li>Don&apos;t leave sensitive data lying around like breadcrumbs for nosy people</li>
                  <li>Don&apos;t try to impress your date with insider knowledge (trust us, it&apos;s not as cool as you think)</li>
                  <li>Don&apos;t use &quot;I forgot&quot; as an excuse – our secrets are more memorable than your favorite meme</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="text-center mb-8">
          <p className="text-lg font-semibold mb-4">By signing this agreement, you&apos;re basically becoming a secret agent (minus the cool gadgets). Do you accept this mission?</p>
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Checkbox id="terms" />
            <Label htmlFor="terms">I solemnly swear that I am up to... keeping secrets</Label>
          </div>
          <Button>
            <UserPlus className="mr-2 h-4 w-4" /> Join the Secret-Keepers Club
          </Button>
        </div>

        <div className="text-center">
          <Lock className="h-12 w-12 mx-auto text-primary" />
          <p className="mt-4 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  )
}