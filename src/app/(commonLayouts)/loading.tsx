import { SkeletonGrid } from "@/components/ui/SkeletonGrid";
import { SkeletonSection } from "@/components/ui/SkeletonSection";

export default function CommonLoading() {
  return (
    <div className="min-h-screen bg-background px-6 py-20">
      <div className="container mx-auto space-y-16">
        <SkeletonSection className="mx-auto max-w-5xl" />
        <SkeletonGrid count={4} />
      </div>
    </div>
  );
}
