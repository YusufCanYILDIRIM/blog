import type { PublicProfile } from "../types/profile.types";

interface ProfileLinksProps {
  readonly profile: Pick<PublicProfile, "websiteUrl" | "githubUrl" | "linkedinUrl">;
}

export function ProfileLinks({ profile }: ProfileLinksProps) {
  const candidates = [
    { label: "Web sitesi", href: profile.websiteUrl },
    { label: "GitHub", href: profile.githubUrl },
    { label: "LinkedIn", href: profile.linkedinUrl },
  ];
  const links = candidates.flatMap(({ label, href }) => {
    const url = URL.parse(href ?? "");
    return url && (url.protocol === "http:" || url.protocol === "https:")
      ? [{ label, href: url.href }]
      : [];
  });

  if (links.length === 0) return null;

  return (
    <ul aria-label="Profil bağlantıları" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4"
          >
            {label}
            <span className="sr-only"> (yeni sekmede açılır)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
