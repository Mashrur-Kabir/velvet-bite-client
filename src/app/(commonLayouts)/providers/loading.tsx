import { SkeletonGrid } from "@/components/ui/SkeletonGrid";
import { SkeletonSection } from "@/components/ui/SkeletonSection";

export default function ProvidersLoading() {
  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <SkeletonSection className="mx-auto max-w-4xl" />
        <div className="mt-16">
          <SkeletonGrid count={6} />
        </div>
      </div>
    </div>
  );
}
