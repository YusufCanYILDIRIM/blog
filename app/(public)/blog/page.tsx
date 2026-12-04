import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Empty, EmptyDescription, EmptyHeader } from "@/components/ui/empty";
import { ROUTES } from "@/constants/routes";
import { PostCard } from "@/features/posts/components/post-card";
import { getPublicPosts } from "@/features/posts/services/post.service";
import { ListPagination } from "@/shared/components/list-pagination";
import { pageParamSchema } from "@/shared/schemas/pagination.schema";

export const metadata: Metadata = { title: "Blog" };

interface PostsPageProps {
  readonly searchParams: Promise<{ readonly sayfa?: string | string[] }>;
}

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const { sayfa } = await searchParams;
  const { items, page, totalPages } = await getPublicPosts(pageParamSchema.parse(sayfa));

  if (page > Math.max(1, totalPages)) notFound();

  return (
    <div className="space-y-8">
      <header className="max-w-prose space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Blog</h1>
        <p className="text-muted-foreground">Yazarların yazılım ve geliştirme üzerine yazıları.</p>
      </header>
      {items.length === 0 ? (
        <Empty className="border py-10">
          <EmptyHeader>
            <EmptyDescription>Henüz yayımlanmış yazı yok.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map((post) => (
            <li key={post.slug} className="min-w-0">
              <PostCard post={post} heading="h2" />
            </li>
          ))}
        </ul>
      )}
      <ListPagination basePath={ROUTES.blog()} page={page} totalPages={totalPages} />
    </div>
  );
}
