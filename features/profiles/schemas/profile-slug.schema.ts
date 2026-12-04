import { z } from "zod";

export const profileSlugSchema = z
  .string()
  .min(1, "Profil adresi en az 1 karakter olmalıdır.")
  .max(100, "Profil adresi en fazla 100 karakter olmalıdır.")
  .regex(/^[a-z0-9-]+$/, "Profil adresi yalnızca küçük Latin harfleri, rakam ve tire içerebilir.");
