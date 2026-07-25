import { SkeletonGrid } from "@/components/ui/SkeletonGrid";
import { SkeletonSection } from "@/components/ui/SkeletonSection";

export default function MealsLoading() {
  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="container mx-auto">
        <SkeletonSection className="mx-auto max-w-5xl" />
        <div className="mt-16">
          <SkeletonGrid count={12} />
        </div>
      </div>
    </div>
  );
}
