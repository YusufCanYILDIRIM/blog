import type { Prisma } from "@/prisma/generated/client";
import type { publicProfileSelect } from "../repositories/profile.repository";

export type PublicProfile = Prisma.ProfileGetPayload<{ select: typeof publicProfileSelect }>;
