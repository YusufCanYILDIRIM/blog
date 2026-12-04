import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <p className="text-muted-foreground mx-auto w-full max-w-5xl px-4 py-5 text-sm sm:px-6">
        © {new Date().getFullYear()} {siteConfig.name}
      </p>
    </footer>
  );
}
