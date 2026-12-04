import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { siteConfig } from "@/config/site";
import type { PublicProfile } from "../types/profile.types";

interface ProfileAvatarProps {
  readonly profile: Pick<PublicProfile, "avatarUrl" | "displayName">;
  readonly className?: string;
}

export function ProfileAvatar({
  profile: { avatarUrl, displayName },
  className,
}: ProfileAvatarProps) {
  const initials = displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.slice(0, 1))
    .join("")
    .toLocaleUpperCase("tr");
  const url = avatarUrl?.trim() ? URL.parse(avatarUrl, siteConfig.url) : null;

  return (
    <Avatar className={className}>
      {url && (url.protocol === "http:" || url.protocol === "https:") && (
        <AvatarImage src={url.href} alt={`${displayName} profil fotoğrafı`} />
      )}
      <AvatarFallback aria-hidden="true">{initials}</AvatarFallback>
    </Avatar>
  );
}
