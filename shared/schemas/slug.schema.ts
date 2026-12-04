import { z } from "zod";

export const slugSchema = z
  .string()
  .min(1, "Adres en az 1 karakter olmalıdır.")
  .max(100, "Adres en fazla 100 karakter olmalıdır.")
  .regex(/^[a-z0-9-]+$/, "Adres yalnızca küçük Latin harfleri, rakam ve tire içerebilir.");
