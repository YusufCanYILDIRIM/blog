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
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { ProjectLinks } from "@/features/projects/components/project-links";
import { getPublicProjectBySlug } from "@/features/projects/services/project.service";
import { MarkdownContent } from "@/shared/components/markdown-content";
import { toSafeHttpUrl } from "@/shared/utils/safe-url";

interface ProjectPageProps {
  readonly params: Promise<{ readonly slug: string }>;
}

const dateFormatter = new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeZone: "UTC" });
const breadcrumbLinkClass =
  "focus-visible:ring-ring focus-visible:ring-offset-background rounded-sm focus-visible:ring-2 focus-visible:ring-offset-2";

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const project = await getPublicProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary?.trim() || "Proje hakkında bilgi ve bağlantılar.",
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  await connection();
  const { slug } = await params;
  const project = await getPublicProjectBySlug(slug);
  if (!project) notFound();

  const { profile } = project.owner;
  const cover = project.coverImage?.trim()
    ? toSafeHttpUrl(URL.parse(project.coverImage, siteConfig.url)?.href)
    : null;

  return (
    <article className="max-w-3xl space-y-8 sm:space-y-10">
      <Breadcrumb aria-label="Sayfa yolu">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href={ROUTES.HOME} />} className={breadcrumbLinkClass}>
              Ana sayfa
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink
              render={<Link href={ROUTES.projects()} />}
              className={breadcrumbLinkClass}
            >
              Projeler
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage>{project.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <header className="space-y-4 wrap-break-word">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
        <div className="text-muted-foreground flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {profile && (
            <Link
              href={ROUTES.person(profile.slug)}
              className="text-foreground underline underline-offset-4"
            >
              {profile.displayName}
            </Link>
          )}
          {project.publishedAt && (
            <time dateTime={project.publishedAt.toISOString()}>
              {dateFormatter.format(project.publishedAt)}
            </time>
          )}
        </div>
        <ProjectLinks project={project} />
      </header>
      {cover && (
        // eslint-disable-next-line @next/next/no-img-element -- Kapak adresleri proje içeriğinden gelir.
        <img src={cover} alt={project.title} className="h-auto w-full rounded-xl border" />
      )}
      <MarkdownContent content={project.content} />
    </article>
  );
}
