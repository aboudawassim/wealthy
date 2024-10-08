'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Award, Info, Scale } from "lucide-react"

export function LicensingInformationComponent() {
  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Licensing Information: The Welthy Way</h1>
        
        <Alert className="mb-8 bg-[#fde9e7]">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Friendly Licensing Reminder</AlertTitle>
          <AlertDescription>
            While we&apos;re keeping things light, remember that our license is as real as your need for perfectly organized documents. Let&apos;s dive into the world of Welthy&apos;s document clearance superpowers!
          </AlertDescription>
        </Alert>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Welcome to Welthy&apos;s License to Organize!</CardTitle>
            <CardDescription>Where documents meet their match</CardDescription>
          </CardHeader>
          <CardContent>
            <p>At Welthy Services, we&apos;re not just paper pushers – we&apos;re licensed document clearance professionals! Our license is like a superhero cape, giving us the power to tackle document chaos with the strength of a thousand filing cabinets. But remember, with great power comes great responsibility (and a lot of paperwork).</p>
          </CardContent>
        </Card>

        <Accordion type="single" collapsible className="w-full mb-8">
          <AccordionItem value="item-1">
            <AccordionTrigger>1. The &quot;Yes, We&apos;re Legit&quot; License</AccordionTrigger>
            <AccordionContent>
              <p>Welthy Services is fully licensed for document clearance by the Ministry of Commerce and Industry, Qatar. Think of it as our golden ticket to the world of document wizardry. We didn&apos;t find this license in a stack of papers – we earned it through blood, sweat, and perfectly organized files.</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>2. The &quot;Trust Us, We Know What We&apos;re Doing&quot; Certification</AccordionTrigger>
            <AccordionContent>
              <p>Our team is certified in various areas of document handling and clearance. It&apos;s like we&apos;ve got black belts in paperwork – if there was a &quot;Document Ninja&quot; title, we&apos;d have it. Each certification is a badge of honor, proudly displayed next to our coffee mugs.</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>3. The &quot;We Play by the Rules&quot; Compliance</AccordionTrigger>
            <AccordionContent>
              <p>We&apos;re more compliant than a well-trained puppy. Our services adhere to all relevant Qatar regulations for document clearance. We don&apos;t just follow the rules – we embrace them like a long-lost friend at a high school reunion.</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger>4. The &quot;Continuous Learning&quot; Commitment</AccordionTrigger>
            <AccordionContent>
              <p>We&apos;re always updating our knowledge and skills. It&apos;s like we&apos;re collecting new abilities – Pokémon style. Gotta learn &apos;em all! Our team regularly attends training sessions, workshops, and conferences. We&apos;re basically professional students of the document clearance world.</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Scale className="mr-2" />
              The Serious Bit (Because Even Document Heroes Need Legal Backup)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>While we&apos;ve had our fun, it&apos;s crucial to understand that Welthy Services operates under strict licensing requirements set forth by the Ministry of Commerce and Industry, Qatar. Our license is regularly audited and renewed to ensure compliance with all applicable laws and regulations in Qatar for document clearance services.</p>
          </CardContent>
        </Card>

        <Tabs defaultValue="licenses" className="mb-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="licenses">Our License</TabsTrigger>
            <TabsTrigger value="certifications">Certifications</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>
          <TabsContent value="licenses">
            <Card>
              <CardHeader>
                <CardTitle>Our Super License</CardTitle>
                <CardDescription>The official stamp of approval</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>License Type</TableHead>
                      <TableHead>Issuing Authority</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Document Clearance License</TableCell>
                      <TableCell>Ministry of Commerce and Industry, Qatar</TableCell>
                      <TableCell><Badge variant="secondary">Active</Badge></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="certifications">
            <Card>
              <CardHeader>
                <CardTitle>Our Wall of Fame</CardTitle>
                <CardDescription>Certifications we&apos;re secretly very proud of</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Certified Document Clearance Specialist (CDCS)</li>
                  <li>Qualified Information Management Professional (QIMP)</li>
                  <li>Certified Information Privacy Professional (CIPP)</li>
                  <li>ISO 27001 Information Security Management</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="compliance">
            <Card>
              <CardHeader>
                <CardTitle>Our Compliance Trophy Case</CardTitle>
                <CardDescription>Because following rules can be cool too</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Ministry of Commerce and Industry Regulations Compliance</li>
                  <li>Data Protection Regulations</li>
                  <li>Document Retention and Disposal Standards</li>
                  <li>Information Security and Confidentiality Guidelines</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Info className="mr-2" />
              Future Horizons
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>At Welthy Services, we&apos;re always looking to expand our capabilities to serve you better. While we currently specialize in document clearance, we&apos;re exploring opportunities to broaden our services in the future. Stay tuned for exciting developments as we continue to grow and evolve!</p>
          </CardContent>
        </Card>

        <div className="text-center">
          <p className="text-lg font-semibold mb-4">Rest assured, when you work with Welthy Services, you&apos;re in professionally licensed hands. We take our responsibilities as seriously as a cat takes nap time.</p>
          <Award className="h-12 w-12 mx-auto text-primary" />
          <p className="mt-4 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  )
}