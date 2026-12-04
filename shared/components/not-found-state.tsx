import { FileQuestion, House } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { ROUTES } from "@/constants/routes";

interface NotFoundStateProps {
  readonly title: string;
  readonly description: string;
}

export function NotFoundState({ title, description }: NotFoundStateProps) {
  return (
    <Empty className="min-h-72 gap-6">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="size-11">
          <FileQuestion aria-hidden="true" className="size-5" />
        </EmptyMedia>
        <EmptyTitle className="text-2xl font-semibold sm:text-3xl">
          <h1>{title}</h1>
        </EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button render={<Link href={ROUTES.HOME} />} nativeButton={false} className="h-11 px-4">
          <House aria-hidden="true" />
          Ana sayfaya dön
        </Button>
      </EmptyContent>
    </Empty>
  );
}
