import type { Metadata } from "next";
import { connection } from "next/server";
import { siteConfig } from "@/config/site";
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
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{siteConfig.name}</h1>
        <p className="text-muted-foreground max-w-prose">{siteConfig.description}</p>
      </header>
      {profiles.length === 0 ? (
        <p className="text-muted-foreground">Henüz yayımlanmış profil yok.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {profiles.map((profile) => (
            <li key={profile.slug}>
              <ProfileCard profile={profile} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
