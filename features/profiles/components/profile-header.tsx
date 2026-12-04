import { MapPin } from "lucide-react";
import type { PublicProfile } from "../types/profile.types";
import { ProfileAvatar } from "./profile-avatar";

interface ProfileHeaderProps {
  readonly profile: PublicProfile;
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
      <ProfileAvatar profile={profile} className="size-24 sm:size-28" />
      <div className="min-w-0 space-y-2 wrap-break-word">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{profile.displayName}</h1>
        {profile.headline && (
          <p className="text-muted-foreground text-lg/relaxed">{profile.headline}</p>
        )}
        {profile.location && (
          <p className="text-muted-foreground flex items-start gap-1.5 text-sm">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span className="min-w-0">{profile.location}</span>
          </p>
        )}
      </div>
    </header>
  );
}
