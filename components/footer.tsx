'use client'

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="py-12 px-4 md:px-6 lg:px-8 border-t bg-muted">
        <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-semibold mb-4">About Welthy Services</h3>
            <p className="text-sm text-muted-foreground">
              Welthy Services is a licensed document clearance and typing center in Qatar, specializing in the preparation of various financial-related documents. We are committed to supporting individuals and businesses with their document processing needs.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link className="text-muted-foreground hover:text-primary" href="/account-opening">Account Opening Documents</Link></li>
              <li><Link className="text-muted-foreground hover:text-primary" href="/personal-finance">Personal Finance Documents</Link></li>
              <li><Link className="text-muted-foreground hover:text-primary" href="/mortgage">Mortgage/Home Documents</Link></li>
              <li><Link className="text-muted-foreground hover:text-primary" href="/car-finance">Car Finance Documents</Link></li>
              <li><Link className="text-muted-foreground hover:text-primary" href="/credit-card">Credit Card Documents</Link></li>
              <li><Link className="text-muted-foreground hover:text-primary" href="/services">All Services</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Legal Information</h3>
            <ul className="space-y-2 text-sm">
              <li><Link className="text-muted-foreground hover:text-primary" href="/terms">Terms of Service</Link></li>
              <li><Link className="text-muted-foreground hover:text-primary" href="/privacy">Privacy Policy</Link></li>
              <li><Link className="text-muted-foreground hover:text-primary" href="/confidentiality">Confidentiality Agreement</Link></li>
              <li>
                <Link className="text-muted-foreground hover:text-primary" href="/licensing">Licensing Information</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Contact Information</h3>
            <address className="text-sm text-muted-foreground not-italic space-y-2">
              <p className="flex items-center"><MapPin className="h-4 w-4 mr-2" /> 123 Business District, Doha, Qatar</p>
              <p className="flex items-center"><Mail className="h-4 w-4 mr-2" /> info@welthyservices.com</p>
              <p className="flex items-center"><Phone className="h-4 w-4 mr-2" /> +974 1234 5678</p>
              <p className="flex items-center"><Clock className="h-4 w-4 mr-2" /> Mon-Fri: 8:00 AM - 6:00 PM</p>
            </address>
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Welthy Services. All rights reserved. Licensed document clearance and typing center in Qatar.</p>
        </div>
      </footer>
    )
}