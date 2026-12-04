import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { ROUTES } from "@/constants/routes";
import { PostCard } from "@/features/posts/components/post-card";
import { getPostsByProfile } from "@/features/posts/services/post.service";
import { ProfileHeader } from "@/features/profiles/components/profile-header";
import { ProfileLinks } from "@/features/profiles/components/profile-links";
import { getPublicProfileBySlug } from "@/features/profiles/services/profile.service";
import { ProjectCard } from "@/features/projects/components/project-card";
import { getProjectsByProfile } from "@/features/projects/services/project.service";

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
  const [projects, posts] = await Promise.all([
    getProjectsByProfile(profile.slug),
    getPostsByProfile(profile.slug),
  ]);

  return (
    <article className="max-w-3xl space-y-8 sm:space-y-10">
      <Breadcrumb aria-label="Sayfa yolu">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink
              render={<Link href={ROUTES.HOME} />}
              className="focus-visible:ring-ring focus-visible:ring-offset-background rounded-sm focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              Ana sayfa
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage>{profile.displayName}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <ProfileHeader profile={profile} />
      <ProfileLinks profile={profile} />
      {profile.bio && (
        <>
          <Separator />
          <section aria-labelledby="hakkinda" className="max-w-prose space-y-3">
            <h2 id="hakkinda" className="text-2xl font-semibold tracking-tight">
              Hakkında
            </h2>
            <p className="text-muted-foreground leading-relaxed wrap-break-word whitespace-pre-line">
              {profile.bio}
            </p>
          </section>
        </>
      )}
      {projects.length > 0 && (
        <>
          <Separator />
          <section aria-labelledby="projeler" className="space-y-4">
            <h2 id="projeler" className="text-2xl font-semibold tracking-tight">
              Projeler
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <li key={project.slug} className="min-w-0">
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
      {posts.length > 0 && (
        <>
          <Separator />
          <section aria-labelledby="son-yazilar" className="space-y-4">
            <h2 id="son-yazilar" className="text-2xl font-semibold tracking-tight">
              Son yazılar
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {posts.map((post) => (
                <li key={post.slug} className="min-w-0">
                  <PostCard post={post} />
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </article>
  );
}
