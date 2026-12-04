import type { Prisma } from "@/prisma/generated/client";
import type {
  publicProjectDetailSelect,
  publicProjectListSelect,
} from "../repositories/project.repository";

export type PublicProjectListItem = Prisma.ProjectGetPayload<{
  select: typeof publicProjectListSelect;
}>;
export type PublicProjectDetail = Prisma.ProjectGetPayload<{
  select: typeof publicProjectDetailSelect;
}>;
