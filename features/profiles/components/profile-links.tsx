import { Code, Globe, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toSafeHttpUrl } from "@/shared/utils/safe-url";
import type { PublicProfile } from "../types/profile.types";

interface ProfileLinksProps {
  readonly profile: Pick<PublicProfile, "websiteUrl" | "githubUrl" | "linkedinUrl">;
}

export function ProfileLinks({ profile }: ProfileLinksProps) {
  const candidates = [
    { label: "Web sitesi", href: profile.websiteUrl, Icon: Globe },
    { label: "GitHub", href: profile.githubUrl, Icon: Code },
    { label: "LinkedIn", href: profile.linkedinUrl, Icon: LinkIcon },
  ];
  const links = candidates.flatMap(({ label, href, Icon }) => {
    const url = toSafeHttpUrl(href);
    return url ? [{ label, href: url, Icon }] : [];
  });

  if (links.length === 0) return null;

  return (
    <ul aria-label="Profil bağlantıları" className="flex flex-wrap gap-2">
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
