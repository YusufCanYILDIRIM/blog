import "server-only";

import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { findPublicProfileBySlug, findPublicProfiles } from "../repositories/profile.repository";
import { profileSlugSchema } from "../schemas/profile-slug.schema";

const PUBLIC_PROFILE_LIMIT = 10;

export const getPublicProfiles = cache(async () =>
  findPublicProfiles(prisma, PUBLIC_PROFILE_LIMIT),
);

export const getPublicProfileBySlug = cache(async (slug: string) => {
  const result = profileSlugSchema.safeParse(slug);
  return result.success ? findPublicProfileBySlug(prisma, result.data) : null;
});
