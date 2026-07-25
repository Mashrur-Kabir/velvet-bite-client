import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface SkeletonSectionProps {
  className?: string;
}

export function SkeletonSection({ className }: SkeletonSectionProps) {
  return (
    <section
      aria-label="Loading section"
      className={cn(
        "rounded-[3rem] border border-border/10 bg-card/90 p-10 shadow-[0_20px_80px_rgba(0,0,0,0.45)]",
        className,
      )}
    >
      <div className="space-y-6">
        <Skeleton className="h-14 w-1/2 rounded-full" />
        <Skeleton className="h-5 w-1/3 rounded-full" />
        <Skeleton className="h-10 w-full rounded-full" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          <Skeleton className="h-14 w-full rounded-[1.5rem]" />
          <Skeleton className="h-14 w-full rounded-[1.5rem]" />
          <Skeleton className="h-14 w-full rounded-[1.5rem]" />
        </div>
      </div>
    </section>
  );
}
