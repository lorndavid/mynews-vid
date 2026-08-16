import { Container } from "@/components/ui/container";
import { Skeleton, SkeletonText } from "@/components/ui/skeleton";

export default function AuthorLoading() {
  return (
    <Container className="py-8" aria-busy="true">
      <div className="rounded-md border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <Skeleton className="size-20 rounded-full sm:size-24" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-8 w-56" />
            <Skeleton className="h-4 w-72" />
            <SkeletonText lines={3} />
          </div>
        </div>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-2.5">
            <Skeleton className="aspect-video w-full rounded-md" />
            <Skeleton className="h-3 w-1/3" />
            <SkeletonText lines={2} />
          </div>
        ))}
      </div>
    </Container>
  );
}
