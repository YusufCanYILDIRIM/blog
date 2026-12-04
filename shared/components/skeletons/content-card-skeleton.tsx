import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function ContentCardSkeleton() {
  return (
    <Card aria-hidden="true" className="h-full">
      <CardHeader className="gap-2">
        <Skeleton className="h-3 w-1/4 motion-reduce:animate-none" />
        <Skeleton className="h-5 w-2/3 motion-reduce:animate-none" />
      </CardHeader>
      <CardContent className="space-y-2">
        <Skeleton className="h-4 w-full motion-reduce:animate-none" />
        <Skeleton className="h-4 w-3/4 motion-reduce:animate-none" />
      </CardContent>
    </Card>
  );
}
