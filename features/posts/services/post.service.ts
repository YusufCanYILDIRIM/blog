import "server-only";

import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { toSkipTake, totalPages } from "@/shared/schemas/pagination.schema";
import { slugSchema } from "@/shared/schemas/slug.schema";
import {
  findPublicPostBySlug,
  findPublicPosts,
  findPublicPostsByAuthorSlug,
} from "../repositories/post.repository";

const PROFILE_POST_LIMIT = 5;

export const getPublicPosts = cache(async (page: number) => {
  const [items, count] = await findPublicPosts(prisma, new Date(), toSkipTake(page));
  return { items, page, totalPages: totalPages(count) };
});

export const getPublicPostBySlug = cache(async (slug: string) => {
  const result = slugSchema.safeParse(slug);
  return result.success ? findPublicPostBySlug(prisma, new Date(), result.data) : null;
});

export const getPostsByProfile = cache(async (profileSlug: string) => {
  const result = slugSchema.safeParse(profileSlug);
  return result.success
    ? findPublicPostsByAuthorSlug(prisma, new Date(), result.data, PROFILE_POST_LIMIT)
    : [];
});
