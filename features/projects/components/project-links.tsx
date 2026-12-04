import { Code, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toSafeHttpUrl } from "@/shared/utils/safe-url";
import type { PublicProjectDetail } from "../types/project.types";

interface ProjectLinksProps {
  readonly project: Pick<PublicProjectDetail, "repoUrl" | "liveUrl">;
}

export function ProjectLinks({ project }: ProjectLinksProps) {
  const candidates = [
    { label: "Kaynak kodu", href: toSafeHttpUrl(project.repoUrl), Icon: Code },
    { label: "Canlı proje", href: toSafeHttpUrl(project.liveUrl), Icon: Globe },
  ];
  const links = candidates.flatMap(({ href, ...link }) => (href ? [{ ...link, href }] : []));

  if (links.length === 0) return null;

  return (
    <ul aria-label="Proje bağlantıları" className="flex flex-wrap gap-2">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <Button
            render={<a href={href} target="_blank" rel="noopener noreferrer" />}
            nativeButton={false}
            variant="outline"
            size="sm"
            className="min-h-9"
          >
            <Icon aria-hidden="true" />
            {label}
            <span className="sr-only"> (yeni sekmede açılır)</span>
          </Button>
        </li>
      ))}
    </ul>
  );
}
