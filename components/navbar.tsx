'use client'
import Link from "next/link";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import { ChevronDown, Menu, Search, User } from "lucide-react";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";


export default function Navbar() { 
    
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
      const handleScroll = () => {
        if (window.scrollY > 10) {
          setIsScrolled(true)
        } else {
          setIsScrolled(false)
        }
      }
  
      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return(
        <header className={`py-4 px-4 md:px-6 lg:px-8 border-b fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-md' : 'bg-background'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold text-primary">Welthy Services</div>
            <span className="text-sm text-muted-foreground hidden lg:inline">Licensed Document Clearance & Typing Center</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link className="text-muted-foreground hover:text-primary transition-colors" href="/">Home</Link>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-muted-foreground hover:text-primary transition-colors">
                Services <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Link href="/account-opening">Account Opening Documents</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/personal-finance">Personal Finance Documents</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/mortgage">Mortgage/Home Documents</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/car-finance">Car Finance Documents</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/credit-card">Credit Card Documents</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Link className="text-muted-foreground hover:text-primary transition-colors" href="/about">About Us</Link>
            <Link className="text-muted-foreground hover:text-primary transition-colors" href="/contact">Contact</Link>
          </nav>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="hidden md:inline-flex">
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:inline-flex">
              <User className="h-5 w-5" />
              <span className="sr-only">Account</span>
            </Button>
            <Button variant="default" className="hidden md:inline-flex" >
            <Link href="/contact">Get a Quote</Link></Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </Button>
          </div>
        </div>
      </header>

    )
}