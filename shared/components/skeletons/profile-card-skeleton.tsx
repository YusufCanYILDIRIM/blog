import { Card, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function ProfileCardSkeleton() {
  return (
    <Card aria-hidden="true" className="h-full">
      <CardHeader className="flex items-start gap-4">
        <Skeleton className="size-12 shrink-0 rounded-full motion-reduce:animate-none" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-2/5 motion-reduce:animate-none" />
          <Skeleton className="h-4 w-4/5 motion-reduce:animate-none" />
          <Skeleton className="h-4 w-1/3 motion-reduce:animate-none" />
        </div>
        <Skeleton className="size-4 shrink-0 motion-reduce:animate-none" />
      </CardHeader>
    </Card>
  );
}
