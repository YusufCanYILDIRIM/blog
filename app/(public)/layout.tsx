import type { ReactNode } from "react";
import { SiteFooter } from "@/shared/components/site-footer";
import { SiteHeader } from "@/shared/components/site-header";

interface PublicLayoutProps {
  readonly children: ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <>
      <SiteHeader />
      <main
        id="icerik"
        tabIndex={-1}
        className="focus-visible:outline-ring mx-auto w-full max-w-5xl flex-1 scroll-mt-16 px-4 py-10 focus-visible:outline-2 focus-visible:-outline-offset-2 sm:px-6 sm:py-16"
      >
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
