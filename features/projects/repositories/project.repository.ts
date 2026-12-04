import type { Prisma, PrismaClient } from "@/prisma/generated/client";
import { publicVisibilityWhere } from "@/shared/utils/public-visibility";

export function publicProjectWhere(now: Date) {
  return {
    ...publicVisibilityWhere(now),
    owner: { active: true },
  } satisfies Prisma.ProjectWhereInput;
}

export const publicProjectListSelect = {
  title: true,
  slug: true,
  summary: true,
  coverImage: true,
  repoUrl: true,
  liveUrl: true,
  publishedAt: true,
  owner: { select: { profile: { select: { slug: true, displayName: true } } } },
} as const satisfies Prisma.ProjectSelect;

export const publicProjectDetailSelect = {
  ...publicProjectListSelect,
  content: true,
} as const satisfies Prisma.ProjectSelect;

const publicProjectOrder = [
  { sortOrder: "asc" },
  { publishedAt: "desc" },
  { id: "asc" },
] satisfies Prisma.ProjectOrderByWithRelationInput[];

export function findPublicProjects(
  db: PrismaClient,
  now: Date,
  { skip, take }: { readonly skip: number; readonly take: number },
) {
  const where = publicProjectWhere(now);
  return db.$transaction(
    [
      db.project.findMany({
        where,
        orderBy: publicProjectOrder,
        skip,
        take,
        select: publicProjectListSelect,
      }),
      db.project.count({ where }),
    ],
    { isolationLevel: "RepeatableRead" },
  );
}

export function findPublicProjectBySlug(db: PrismaClient, now: Date, slug: string) {
  return db.project.findFirst({
    where: { ...publicProjectWhere(now), slug },
    select: publicProjectDetailSelect,
  });
}

export function findPublicProjectsByOwnerSlug(
  db: PrismaClient,
  now: Date,
  profileSlug: string,
  limit: number,
) {
  const where = publicProjectWhere(now);
  return db.project.findMany({
    where: { ...where, owner: { ...where.owner, profile: { slug: profileSlug } } },
    orderBy: publicProjectOrder,
    take: limit,
    select: publicProjectListSelect,
  });
}
