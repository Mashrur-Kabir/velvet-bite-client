import { cn } from "@/lib/utils";
import { SkeletonCard } from "@/components/ui/SkeletonCard";

interface SkeletonGridProps {
  count?: number;
  className?: string;
}

export function SkeletonGrid({ count = 4, className }: SkeletonGridProps) {
  return (
    <div className={cn("grid grid-cols-1 gap-8 lg:grid-cols-4", className)}>
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}
