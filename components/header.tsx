"use client"

import React from 'react'
import Link from 'next/link'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export default function Header() {
  return (
    <header className="bg-primary text-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            SLM Circulators
          </Link>
          <NavigationMenu>
            <NavigationMenuList className="gap-2">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-white hover:text-blue-100 text-sm font-normal">Products</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[200px] gap-3 p-4 bg-white">
                    <li>
                      <Link href="/products/10mm-smt" className="block p-2 hover:bg-slate-100 text-gray-700">
                        Wireless Infrastructure
                      </Link>
                    </li>
                    <li>
                      <Link href="/products/rf-energy" className="block p-2 hover:bg-slate-100 text-gray-700">
                        RF Energy
                      </Link>
                    </li>
                    <li>
                      <Link href="/products/avionics-mil" className="block p-2 hover:bg-slate-100 text-gray-700">
                        Avionics/MIL
                      </Link>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink className="text-white hover:text-blue-100">
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/about" legacyBehavior passHref>
                  <NavigationMenuLink className="text-white hover:text-blue-100">
                    About Us
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/news" legacyBehavior passHref>
                  <NavigationMenuLink className="text-white hover:text-blue-100">
                    News
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/design" legacyBehavior passHref>
                  <NavigationMenuLink className="text-white hover:text-blue-100">
                    Design
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/manufacturing" legacyBehavior passHref>
                  <NavigationMenuLink className="text-white hover:text-blue-100">
                    Manufacturing
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/quality" legacyBehavior passHref>
                  <NavigationMenuLink className="text-white hover:text-blue-100">
                    Quality
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/contact" legacyBehavior passHref>
                  <NavigationMenuLink className="text-white hover:text-blue-100">
                    Contact
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </header>
  )
}