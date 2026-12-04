import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ROUTES } from "@/constants/routes";
import { readingMinutes } from "@/shared/utils/reading-time";
import type { PublicPostDetail } from "../types/post.types";

interface PostMetaProps {
  readonly post: PublicPostDetail;
}

const dateFormatter = new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeZone: "UTC" });

export function PostMeta({ post }: PostMetaProps) {
  const { profile } = post.author;
  const { publishedAt, category, tags } = post;

  return (
    <>
      <div className="text-muted-foreground flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {profile && (
          <Link
            href={ROUTES.person(profile.slug)}
            className="text-foreground underline underline-offset-4"
          >
            {profile.displayName}
          </Link>
        )}
        {publishedAt && (
          <time dateTime={publishedAt.toISOString()}>{dateFormatter.format(publishedAt)}</time>
        )}
        <span>{readingMinutes(post.content)} dk okuma</span>
      </div>
      {(category || tags.length > 0) && (
        <div className="flex flex-wrap gap-2">
          {category && <Badge variant="secondary">{category.name}</Badge>}
          {tags.map(({ tag }) => (
            <Badge key={tag.slug} variant="outline">
              {tag.name}
            </Badge>
          ))}
        </div>
      )}
    </>
  );
}
