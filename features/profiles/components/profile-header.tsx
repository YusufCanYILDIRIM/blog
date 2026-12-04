import type { PublicProfile } from "../types/profile.types";
import { ProfileAvatar } from "./profile-avatar";

interface ProfileHeaderProps {
  readonly profile: PublicProfile;
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
      <ProfileAvatar profile={profile} className="size-20" />
      <div className="min-w-0 space-y-2 break-words">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{profile.displayName}</h1>
        {profile.headline && <p className="text-lg">{profile.headline}</p>}
        {profile.location && <p className="text-muted-foreground text-sm">{profile.location}</p>}
      </div>
    </header>
  );
}
