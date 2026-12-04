import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES } from "@/constants/routes";
import type { PublicProfile } from "../types/profile.types";
import { ProfileAvatar } from "./profile-avatar";

interface ProfileCardProps {
  readonly profile: PublicProfile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <Link href={ROUTES.person(profile.slug)} className="group block h-full rounded-xl">
      <Card className="group-hover:bg-muted/50 h-full transition-colors">
        <CardHeader className="flex items-center gap-4">
          <ProfileAvatar profile={profile} className="size-12" />
          <div className="min-w-0 space-y-1 break-words">
            <CardTitle>
              <h2 className="underline-offset-4 group-hover:underline group-focus-visible:underline">
                {profile.displayName}
              </h2>
            </CardTitle>
            {profile.headline && <CardDescription>{profile.headline}</CardDescription>}
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}
