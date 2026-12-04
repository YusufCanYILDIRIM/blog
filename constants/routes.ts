/**
 * Uygulama içi route path'leri. Hardcoded string yerine bu sabitler kullanılır
 * (bkz. proje kuralları §20 — Yasak #9). Yeni bir route eklendikçe buraya
 * ilgili sabit eklenir.
 */
export const ROUTES = {
  HOME: "/",
  PROJECTS: "/projeler",
  BLOG: "/blog",
  CONTACT: "/iletisim",
  person(slug: string) {
    return `/kisiler/${encodeURIComponent(slug)}`;
  },
} as const;
