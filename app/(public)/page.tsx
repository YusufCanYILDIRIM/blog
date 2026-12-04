import { ArrowRight, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia } from "@/components/ui/empty";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { ProfileCard } from "@/features/profiles/components/profile-card";
import { getPublicProfiles } from "@/features/profiles/services/profile.service";

export const metadata: Metadata = {
  title: { absolute: siteConfig.name },
  description: siteConfig.description,
};

export default async function HomePage() {
  await connection();
  const profiles = await getPublicProfiles();

  return (
    <div className="space-y-10 sm:space-y-14">
      <header className="max-w-3xl space-y-5 py-8 sm:py-12">
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          {siteConfig.name}
        </h1>
        <p className="text-muted-foreground max-w-prose text-base/relaxed sm:text-lg/relaxed">
          {siteConfig.description}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button
            render={<Link href={ROUTES.PROJECTS} />}
            nativeButton={false}
            size="lg"
            className="h-11 px-4"
          >
            Projeleri incele <ArrowRight aria-hidden="true" />
          </Button>
          <Button
            render={<Link href={ROUTES.BLOG} />}
            nativeButton={false}
            variant="outline"
            size="lg"
            className="h-11 px-4"
          >
            Blogu oku
          </Button>
        </div>
      </header>
      <Separator />
      <section aria-labelledby="yazarlar" className="space-y-6">
        <div className="space-y-2">
          <h2 id="yazarlar" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Yazarlar
          </h2>
          <p className="text-muted-foreground">Projeleri geliştiren ve blogu yazan kişiler.</p>
        </div>
        {profiles.length === 0 ? (
          <Empty className="border py-10">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Users aria-hidden="true" />
              </EmptyMedia>
              <EmptyDescription>Henüz yayımlanmış profil yok.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {profiles.map((profile) => (
              <li key={profile.slug} className="min-w-0">
                <ProfileCard profile={profile} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
