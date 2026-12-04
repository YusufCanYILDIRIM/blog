"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteNavigationItems } from "./site-navigation-items";

export function SiteNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <NavigationMenu aria-label="Ana menü" className="max-md:hidden">
        <NavigationMenuList className="gap-1">
          {siteNavigationItems.map(({ href, label }) => (
            <NavigationMenuItem key={href}>
              <NavigationMenuLink
                render={<Link href={href} />}
                active={pathname === href}
                className="text-muted-foreground hover:text-foreground data-active:text-foreground px-3 data-active:font-semibold"
              >
                {label}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={<Button variant="ghost" size="icon-lg" className="size-11 md:hidden" />}
          aria-label="Menüyü aç"
        >
          <Menu aria-hidden="true" />
        </SheetTrigger>
        <SheetContent showCloseButton={false}>
          <SheetHeader className="min-h-16 justify-center px-5 pr-16">
            <SheetTitle>Ana menü</SheetTitle>
            <SheetClose
              render={
                <Button variant="ghost" size="icon-lg" className="absolute top-2 right-2 size-11" />
              }
              aria-label="Menüyü kapat"
            >
              <X aria-hidden="true" />
            </SheetClose>
          </SheetHeader>
          <nav aria-label="Ana menü" className="px-3">
            <ul className="space-y-1">
              {siteNavigationItems.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring aria-[current=page]:bg-muted aria-[current=page]:text-foreground flex min-h-11 items-center rounded-lg px-3 focus-visible:ring-2 aria-[current=page]:font-semibold"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
