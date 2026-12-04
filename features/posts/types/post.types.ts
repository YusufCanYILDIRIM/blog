import type { Prisma } from "@/prisma/generated/client";
import type { publicPostDetailSelect, publicPostListSelect } from "../repositories/post.repository";

export type PublicPostListItem = Prisma.PostGetPayload<{
  select: typeof publicPostListSelect;
}>;
export type PublicPostDetail = Prisma.PostGetPayload<{
  select: typeof publicPostDetailSelect;
}>;
