import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/site";
import { siteNavigationItems } from "./site-navigation-items";

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-5xl px-4 sm:px-6">
      <Separator />
      <div className="text-muted-foreground flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <nav aria-label="Alt menü">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {siteNavigationItems.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="hover:text-foreground focus-visible:ring-ring focus-visible:ring-offset-background rounded-sm underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-offset-2"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
