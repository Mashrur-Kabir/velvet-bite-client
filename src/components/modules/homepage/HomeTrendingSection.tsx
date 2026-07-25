import { TrendingMealCard } from "@/components/modules/homepage/TrendingMealCard";
import { IMeal } from "@/types";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

interface HomeTrendingSectionProps {
  trendingMeals: IMeal[];
}

export function HomeTrendingSection({
  trendingMeals,
}: HomeTrendingSectionProps) {
  return (
    <section className="container mx-auto px-6 py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Trending Now
          </h2>
          <p className="mt-3 text-sm uppercase tracking-[0.3em] text-muted-foreground/70">
            Hand-picked favorites from the velvet kitchen.
          </p>
        </div>

        <Button
          asChild
          variant="ghost"
          className="text-primary font-bold group"
        >
          <Link href="/meals">
            Browse All
            <ChevronRight className="ml-1 size-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {trendingMeals.map((meal) => (
          <TrendingMealCard key={meal.id} meal={meal} />
        ))}
      </div>
    </section>
  );
}
