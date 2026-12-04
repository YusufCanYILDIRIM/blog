import { z } from "zod";

export const PAGE_SIZE = 12;

export const pageParamSchema = z.preprocess(
  (value) => (Array.isArray(value) ? value[0] : value),
  z.coerce.number().int().min(1).catch(1),
);

export function toSkipTake(page: number) {
  return { skip: Math.min((page - 1) * PAGE_SIZE, Number.MAX_SAFE_INTEGER), take: PAGE_SIZE };
}

export function totalPages(count: number) {
  return Math.ceil(count / PAGE_SIZE);
}
