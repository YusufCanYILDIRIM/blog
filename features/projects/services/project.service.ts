import "server-only";

import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { toSkipTake, totalPages } from "@/shared/schemas/pagination.schema";
import { slugSchema } from "@/shared/schemas/slug.schema";
import {
  findPublicProjectBySlug,
  findPublicProjects,
  findPublicProjectsByOwnerSlug,
} from "../repositories/project.repository";

const PROFILE_PROJECT_LIMIT = 6;

export const getPublicProjects = cache(async (page: number) => {
  const [items, count] = await findPublicProjects(prisma, new Date(), toSkipTake(page));
  return { items, page, totalPages: totalPages(count) };
});

export const getPublicProjectBySlug = cache(async (slug: string) => {
  const result = slugSchema.safeParse(slug);
  return result.success ? findPublicProjectBySlug(prisma, new Date(), result.data) : null;
});

export const getProjectsByProfile = cache(async (profileSlug: string) => {
  const result = slugSchema.safeParse(profileSlug);
  return result.success
    ? findPublicProjectsByOwnerSlug(prisma, new Date(), result.data, PROFILE_PROJECT_LIMIT)
    : [];
});
