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
import { PostMeta } from "@/features/posts/components/post-meta";
import { getPublicPostBySlug } from "@/features/posts/services/post.service";
import { MarkdownContent } from "@/shared/components/markdown-content";
import { toSafeHttpUrl } from "@/shared/utils/safe-url";

interface PostPageProps {
  readonly params: Promise<{ readonly slug: string }>;
}

const breadcrumbLinkClass =
  "focus-visible:ring-ring focus-visible:ring-offset-background rounded-sm focus-visible:ring-2 focus-visible:ring-offset-2";

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const post = await getPublicPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt?.trim() || "Blog yazısı.",
  };
}

export default async function PostPage({ params }: PostPageProps) {
  await connection();
  const { slug } = await params;
  const post = await getPublicPostBySlug(slug);
  if (!post) notFound();

  const cover = post.coverImage?.trim()
    ? toSafeHttpUrl(URL.parse(post.coverImage, siteConfig.url)?.href)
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
            <BreadcrumbLink render={<Link href={ROUTES.blog()} />} className={breadcrumbLinkClass}>
              Blog
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage>{post.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <header className="space-y-4 wrap-break-word">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{post.title}</h1>
        <PostMeta post={post} />
      </header>
      {cover && (
        // eslint-disable-next-line @next/next/no-img-element -- Kapak adresleri yazı içeriğinden gelir.
        <img src={cover} alt={post.title} className="h-auto w-full rounded-xl border" />
      )}
      <MarkdownContent content={post.content} />
    </article>
  );
}
