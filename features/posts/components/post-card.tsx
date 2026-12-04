import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES } from "@/constants/routes";
import type { PublicPostListItem } from "../types/post.types";

interface PostCardProps {
  readonly post: PublicPostListItem;
  readonly heading?: "h2" | "h3";
}

const dateFormatter = new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeZone: "UTC" });

export function PostCard({ post, heading: Heading = "h3" }: PostCardProps) {
  const { profile } = post.author;
  const { publishedAt, category } = post;

  return (
    <Card className="hover:bg-muted/50 has-[a:focus-visible]:ring-ring relative h-full transition-colors has-[a:focus-visible]:ring-2">
      <CardHeader className="flex items-start gap-4">
        <div className="min-w-0 flex-1 space-y-2 wrap-break-word">
          <CardTitle className="font-semibold">
            <Heading>
              <Link
                href={ROUTES.post(post.slug)}
                className="underline-offset-4 outline-none group-hover/card:underline after:absolute after:inset-0 focus-visible:underline"
              >
                {post.title}
              </Link>
            </Heading>
          </CardTitle>
          {post.excerpt && <CardDescription>{post.excerpt}</CardDescription>}
          {(profile || publishedAt) && (
            <p className="text-muted-foreground flex flex-wrap gap-x-2 text-sm">
              {profile && <span>{profile.displayName}</span>}
              {publishedAt && (
                <time dateTime={publishedAt.toISOString()}>
                  {dateFormatter.format(publishedAt)}
                </time>
              )}
            </p>
          )}
          {category && <Badge variant="secondary">{category.name}</Badge>}
        </div>
        <ArrowUpRight className="text-muted-foreground size-4 shrink-0" aria-hidden="true" />
      </CardHeader>
    </Card>
  );
}
