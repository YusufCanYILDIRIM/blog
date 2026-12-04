import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Empty, EmptyDescription, EmptyHeader } from "@/components/ui/empty";
import { ROUTES } from "@/constants/routes";
import { ProjectCard } from "@/features/projects/components/project-card";
import { getPublicProjects } from "@/features/projects/services/project.service";
import { ListPagination } from "@/shared/components/list-pagination";
import { pageParamSchema } from "@/shared/schemas/pagination.schema";

export const metadata: Metadata = { title: "Projeler" };

interface ProjectsPageProps {
  readonly searchParams: Promise<{ readonly sayfa?: string | string[] }>;
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const { sayfa } = await searchParams;
  const { items, page, totalPages } = await getPublicProjects(pageParamSchema.parse(sayfa));

  if (totalPages > 0 && page > totalPages) notFound();

  return (
    <div className="space-y-8">
      <header className="max-w-prose space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Projeler</h1>
        <p className="text-muted-foreground">Yazarların geliştirdiği projeler ve denemeler.</p>
      </header>
      {items.length === 0 ? (
        <Empty className="border py-10">
          <EmptyHeader>
            <EmptyDescription>Henüz yayımlanmış proje yok.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((project) => (
            <li key={project.slug} className="min-w-0">
              <ProjectCard project={project} heading="h2" />
            </li>
          ))}
        </ul>
      )}
      <ListPagination basePath={ROUTES.projects()} page={page} totalPages={totalPages} />
    </div>
  );
}
