import { Container } from "@/components/ui/container";
import { Skeleton, SkeletonText } from "@/components/ui/skeleton";

export default function SectionLoading() {
  return (
    <Container className="py-8" aria-busy="true">
      <Skeleton className="h-4 w-56" />
      <Skeleton className="mt-6 h-10 w-72" />
      <Skeleton className="mt-3 h-4 w-full max-w-xl" />
      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <div>
            <Skeleton className="aspect-[16/9] w-full rounded-md" />
            <Skeleton className="mt-4 h-6 w-2/3" />
            <SkeletonText lines={3} className="mt-3" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-2.5">
                <Skeleton className="aspect-video w-full rounded-md" />
                <Skeleton className="h-3 w-1/3" />
                <SkeletonText lines={2} />
              </div>
            ))}
          </div>
        </div>
        <div className="hidden space-y-8 lg:block">
          <Skeleton className="h-4 w-32" />
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonText key={i} lines={2} />
          ))}
        </div>
      </div>
    </Container>
  );
}
