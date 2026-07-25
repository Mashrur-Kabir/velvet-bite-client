import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface SkeletonCardProps {
  className?: string;
}

export function SkeletonCard({ className }: SkeletonCardProps) {
  return (
    <div
      data-testid="skeleton-card"
      className={cn(
        "rounded-[2.5rem] border border-border/10 bg-card/90 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)]",
        className,
      )}
    >
      <Skeleton className="h-52 w-full rounded-[2rem]" />
      <div className="mt-6 space-y-4">
        <Skeleton className="h-5 w-3/4 rounded-full" />
        <Skeleton className="h-4 w-1/2 rounded-full" />
        <div className="flex flex-wrap gap-3">
          <Skeleton className="h-10 w-24 rounded-full" />
          <Skeleton className="h-10 w-20 rounded-full" />
        </div>
      </div>
    </div>
  );
}
