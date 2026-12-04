import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { SiteNavigation } from "./site-navigation";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex min-h-16 w-full max-w-5xl items-center gap-2 px-4 sm:gap-4 sm:px-6">
        <Link
          href={ROUTES.HOME}
          className="focus-visible:ring-ring focus-visible:ring-offset-background mr-auto rounded-sm font-semibold tracking-tight underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-offset-2"
        >
          {siteConfig.name}
        </Link>
        <SiteNavigation />
        <ThemeToggle />
      </div>
    </header>
  );
}
