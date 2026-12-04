import { ROUTES } from "@/constants/routes";

export const siteNavigationItems = [
  { href: ROUTES.PROJECTS, label: "Projeler" },
  { href: ROUTES.BLOG, label: "Blog" },
  { href: ROUTES.CONTACT, label: "İletişim" },
] as const;
