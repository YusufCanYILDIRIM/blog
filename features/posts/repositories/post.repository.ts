import type { Prisma, PrismaClient } from "@/prisma/generated/client";
import { publicVisibilityWhere } from "@/shared/utils/public-visibility";

export function publicPostWhere(now: Date) {
  return {
    ...publicVisibilityWhere(now),
    author: { active: true },
  } satisfies Prisma.PostWhereInput;
}

export const publicPostListSelect = {
  title: true,
  slug: true,
  excerpt: true,
  coverImage: true,
  publishedAt: true,
  author: { select: { profile: { select: { slug: true, displayName: true } } } },
  category: { select: { name: true, slug: true } },
} as const satisfies Prisma.PostSelect;

/** Bir yazının sayfada gösterilecek en fazla etiket sayısı. */
const POST_TAG_LIMIT = 20;

export const publicPostDetailSelect = {
  ...publicPostListSelect,
  content: true,
  tags: {
    select: { tag: { select: { name: true, slug: true } } },
    orderBy: { tag: { name: "asc" } },
    take: POST_TAG_LIMIT,
  },
} as const satisfies Prisma.PostSelect;

const publicPostOrder = [
  { publishedAt: "desc" },
  { id: "asc" },
] satisfies Prisma.PostOrderByWithRelationInput[];

export function findPublicPosts(
  db: PrismaClient,
  now: Date,
  { skip, take }: { readonly skip: number; readonly take: number },
) {
  const where = publicPostWhere(now);
  return db.$transaction(
    [
      db.post.findMany({
        where,
        orderBy: publicPostOrder,
        skip,
        take,
        select: publicPostListSelect,
      }),
      db.post.count({ where }),
    ],
    { isolationLevel: "RepeatableRead" },
  );
}

export function findPublicPostBySlug(db: PrismaClient, now: Date, slug: string) {
  return db.post.findFirst({
    where: { ...publicPostWhere(now), slug },
    select: publicPostDetailSelect,
  });
}

export function findPublicPostsByAuthorSlug(
  db: PrismaClient,
  now: Date,
  profileSlug: string,
  limit: number,
) {
  const where = publicPostWhere(now);
  return db.post.findMany({
    where: { ...where, author: { ...where.author, profile: { slug: profileSlug } } },
    orderBy: publicPostOrder,
    take: limit,
    select: publicPostListSelect,
  });
}
