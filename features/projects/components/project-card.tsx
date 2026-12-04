import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES } from "@/constants/routes";
import type { PublicProjectListItem } from "../types/project.types";

interface ProjectCardProps {
  readonly project: PublicProjectListItem;
  readonly heading?: "h2" | "h3";
}

export function ProjectCard({ project, heading: Heading = "h3" }: ProjectCardProps) {
  const profile = project.owner.profile;
  const year = project.publishedAt?.getUTCFullYear();

  return (
    <Card className="hover:bg-muted/50 has-[a:focus-visible]:ring-ring relative h-full transition-colors has-[a:focus-visible]:ring-2">
      <CardHeader className="flex items-start gap-4">
        <div className="min-w-0 flex-1 space-y-2 wrap-break-word">
          <CardTitle className="font-semibold">
            <Heading>
              <Link
                href={ROUTES.project(project.slug)}
                className="underline-offset-4 outline-none group-hover/card:underline after:absolute after:inset-0 focus-visible:underline"
              >
                {project.title}
              </Link>
            </Heading>
          </CardTitle>
          {project.summary && <CardDescription>{project.summary}</CardDescription>}
          {(profile || year !== undefined) && (
            <p className="text-muted-foreground flex flex-wrap gap-x-2 text-sm">
              {profile && <span>{profile.displayName}</span>}
              {year !== undefined && <time dateTime={String(year)}>{year}</time>}
            </p>
          )}
        </div>
        <ArrowUpRight className="text-muted-foreground size-4 shrink-0" aria-hidden="true" />
      </CardHeader>
    </Card>
  );
}
