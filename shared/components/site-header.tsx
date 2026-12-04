import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes";

const navigation = [
  { href: ROUTES.PROJECTS, label: "Projeler" },
  { href: ROUTES.BLOG, label: "Blog" },
  { href: ROUTES.CONTACT, label: "İletişim" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-4 sm:px-6">
        <Link href={ROUTES.HOME} className="font-semibold underline-offset-4 hover:underline">
          {siteConfig.name}
        </Link>
        <nav aria-label="Ana menü">
          <ul className="text-muted-foreground flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="hover:text-foreground underline-offset-4 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
