"use client";

import Link from "next/link";
import { NAV_LINKS } from "@/src/config";       
import { usePathname } from "next/navigation";
import { Tabs, TabsList, TabsTrigger } from "@/src/components/ui/tabs";

export function Navbar() {
    const pathname = usePathname();
    
    return(
        <nav className="inset-0 py-6 grid place-items-center">
          <Tabs value={pathname} className="w-auto">
            <TabsList>
            {NAV_LINKS.map(link => (
              <TabsTrigger key={link.id} value={link.href} asChild>
                <Link href={link.href}>{link.title}</Link>
              </TabsTrigger>
            ))}
            </TabsList>
          </Tabs>
        </nav>
    )
}