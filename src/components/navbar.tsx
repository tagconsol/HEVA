"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";

const expertise = [
  { title: "HEVA Labs™", href: "/expertise/labs", description: "AI-driven analytics and decision support tools." },
  { title: "HEVA Evidence™", href: "/expertise/evidence", description: "RWE, HEOR, and value-based outcomes research." },
  { title: "HEVA Comms™", href: "/expertise/comms", description: "Medical communications and scientific narratives." },
  { title: "HEVA Advisory™", href: "/expertise/advisory", description: "Strategic medical affairs and consulting services." },
];

const navLinks = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
];

const otherLinks = [
  { name: "THERAPEUTIC AREAS", href: "/therapeutic-areas" },
  { name: "INSIGHTS", href: "/insights" },
  { name: "CAREERS", href: "/careers" },
  { name: "CONTACT", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 z-50 w-full border-b border-secondary/10 bg-white/80 backdrop-blur-md h-20 flex items-center">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1 group">
          <span className="text-2xl font-bold tracking-tight text-slate-900">HE</span>
          <span className="text-2xl font-bold tracking-tight text-secondary">VA</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-2">
          <nav className="flex items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-xs font-bold tracking-widest transition-colors",
                  pathname === link.href ? "text-secondary" : "text-slate-600 hover:text-secondary"
                )}
              >
                {link.name}
              </Link>
            ))}

            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-xs font-bold tracking-widest text-slate-600 hover:text-secondary data-[state=open]:text-secondary h-auto py-2 px-4 uppercase border-none ring-0">
                    EXPERTISE
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                      {expertise.map((item) => (
                        <ListItem key={item.title} title={item.title} href={item.href}>
                          {item.description}
                        </ListItem>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {otherLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-xs font-bold tracking-widest transition-colors",
                  pathname === link.href ? "text-secondary" : "text-slate-600 hover:text-secondary"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <Button asChild className="ml-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-[10px] tracking-widest px-6 h-10 rounded-none uppercase">
            <Link href="/contact">Partner with us</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-white border-b border-secondary/10 p-6 flex flex-col gap-4 animate-in slide-in-from-top lg:hidden shadow-xl">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="text-xs font-bold tracking-widest text-slate-600" onClick={() => setIsOpen(false)}>{link.name}</Link>
          ))}
          <div className="space-y-2">
            <span className="text-[10px] font-black text-slate-400 tracking-tighter uppercase">Expertise</span>
            {expertise.map((item) => (
              <Link key={item.title} href={item.href} className="block text-xs font-bold text-slate-600 pl-4" onClick={() => setIsOpen(false)}>{item.title}</Link>
            ))}
          </div>
          {otherLinks.map((link) => (
            <Link key={link.name} href={link.href} className="text-xs font-bold tracking-widest text-slate-600" onClick={() => setIsOpen(false)}>{link.name}</Link>
          ))}
          <Button asChild className="bg-slate-900 text-white font-bold text-xs tracking-widest w-full">
            <Link href="/contact" onClick={() => setIsOpen(false)}>Partner with us</Link>
          </Button>
        </div>
      )}
    </header>
  );
}

const ListItem = React.forwardRef<React.ElementRef<"a">, React.ComponentPropsWithoutRef<"a">>(({ className, title, children, href, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href || "#"}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-slate-100 focus:bg-slate-100",
            className
          )}
          {...props}
        >
          <div className="text-xs font-bold leading-none text-slate-900">{title}</div>
          <p className="line-clamp-2 text-[10px] leading-snug text-slate-500 mt-1">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
