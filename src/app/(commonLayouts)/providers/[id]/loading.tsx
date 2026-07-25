import { SkeletonGrid } from "@/components/ui/SkeletonGrid";
import { SkeletonSection } from "@/components/ui/SkeletonSection";

export default function ProviderDetailsLoading() {
  return (
    <div className="min-h-screen bg-card pb-32 px-6 pt-20">
      <div className="container mx-auto">
        <SkeletonSection className="mx-auto max-w-5xl" />
        <div className="mt-16">
          <SkeletonGrid count={4} />
        </div>
      </div>
    </div>
  );
}
