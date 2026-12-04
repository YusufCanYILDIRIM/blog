import type { Prisma, PrismaClient } from "@/prisma/generated/client";

export const publicProfileSelect = {
  slug: true,
  displayName: true,
  headline: true,
  bio: true,
  avatarUrl: true,
  location: true,
  websiteUrl: true,
  githubUrl: true,
  linkedinUrl: true,
} as const satisfies Prisma.ProfileSelect;

const activeUser = { user: { active: true } } satisfies Prisma.ProfileWhereInput;

export function findPublicProfiles(db: PrismaClient, limit: number) {
  return db.profile.findMany({
    where: activeUser,
    orderBy: [{ sortOrder: "asc" }, { displayName: "asc" }],
    take: limit,
    select: publicProfileSelect,
  });
}

export function findPublicProfileBySlug(db: PrismaClient, slug: string) {
  return db.profile.findUnique({
    where: { slug, ...activeUser },
    select: publicProfileSelect,
  });
}
