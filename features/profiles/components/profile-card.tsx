import { ArrowUpRight, MapPin } from "lucide-react";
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
    <Card className="hover:bg-muted/50 has-[a:focus-visible]:ring-ring relative h-full transition-colors has-[a:focus-visible]:ring-2">
      <CardHeader className="flex items-start gap-4">
        <ProfileAvatar profile={profile} className="size-12" />
        <div className="min-w-0 flex-1 space-y-1 wrap-break-word">
          <CardTitle className="font-semibold">
            <h3>
              <Link
                href={ROUTES.person(profile.slug)}
                className="underline-offset-4 outline-none group-hover/card:underline after:absolute after:inset-0 focus-visible:underline"
              >
                {profile.displayName}
              </Link>
            </h3>
          </CardTitle>
          {profile.headline && <CardDescription>{profile.headline}</CardDescription>}
          {profile.location && (
            <p className="text-muted-foreground flex items-start gap-1.5 pt-1 text-sm">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0">{profile.location}</span>
            </p>
          )}
        </div>
        <ArrowUpRight className="text-muted-foreground size-4 shrink-0" aria-hidden="true" />
      </CardHeader>
    </Card>
  );
}
