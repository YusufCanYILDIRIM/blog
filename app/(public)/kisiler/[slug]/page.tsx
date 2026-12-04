import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ProfileHeader } from "@/features/profiles/components/profile-header";
import { ProfileLinks } from "@/features/profiles/components/profile-links";
import { getPublicProfileBySlug } from "@/features/profiles/services/profile.service";

interface ProfilePageProps {
  readonly params: Promise<{ readonly slug: string }>;
}

const BIO_DESCRIPTION_LIMIT = 160;

export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const profile = await getPublicProfileBySlug(slug);

  if (!profile) return { title: "Kişi bulunamadı" };

  return {
    title: profile.displayName,
    description: profile.headline?.trim() || profile.bio?.slice(0, BIO_DESCRIPTION_LIMIT) || null,
  };
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  await connection();
  const { slug } = await params;
  const profile = await getPublicProfileBySlug(slug);

  if (!profile) notFound();

  return (
    <article className="max-w-2xl space-y-6">
      <ProfileHeader profile={profile} />
      {profile.bio && (
        <p className="leading-relaxed break-words whitespace-pre-line">{profile.bio}</p>
      )}
      <ProfileLinks profile={profile} />
    </article>
  );
}
