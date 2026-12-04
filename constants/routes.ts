export function pageHref(basePath: string, page = 1) {
  return page > 1 ? `${basePath}?sayfa=${page}` : basePath;
}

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
  projects(page?: number) {
    return pageHref(ROUTES.PROJECTS, page);
  },
  project(slug: string) {
    return `${ROUTES.PROJECTS}/${encodeURIComponent(slug)}`;
  },
  blog(page?: number) {
    return pageHref(ROUTES.BLOG, page);
  },
  post(slug: string) {
    return `${ROUTES.BLOG}/${encodeURIComponent(slug)}`;
  },
} as const;
