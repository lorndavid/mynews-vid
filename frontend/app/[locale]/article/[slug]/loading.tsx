import { Skeleton, SkeletonText } from "@/components/ui/skeleton";

export default function ArticleLoading() {
  return (
    <div className="mx-auto w-full max-w-[760px] px-4 py-8 sm:px-6" aria-busy="true">
      <Skeleton className="h-4 w-64" />
      <Skeleton className="mt-6 h-4 w-32" />
      <Skeleton className="mt-4 h-12 w-full" />
      <Skeleton className="mt-2 h-12 w-4/5" />
      <Skeleton className="mt-4 h-5 w-full max-w-lg" />
      <div className="mt-6 flex items-center gap-3">
        <Skeleton className="size-11 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-3 w-64" />
        </div>
      </div>
      <Skeleton className="mt-8 aspect-[16/9] w-full rounded-md" />
      <div className="mt-10 space-y-5">
        <SkeletonText lines={6} />
        <SkeletonText lines={4} />
      </div>
    </div>
  );
}
