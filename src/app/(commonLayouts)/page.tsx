import { publicService } from "@/services/publicServices/public.service";
import { userService } from "@/services/userServices/user.service";
import { HomeCategoriesSection } from "@/components/modules/homepage/HomeCategoriesSection";
import { HomeCtaSection } from "@/components/modules/homepage/HomeCtaSection";
import { HomeHeroSection } from "@/components/modules/homepage/HomeHeroSection";
import { HomeProvidersSection } from "@/components/modules/homepage/HomeProvidersSection";
import { HomeTrendingSection } from "@/components/modules/homepage/HomeTrendingSection";
import { ICategory, IMeal, IProvider } from "@/types";

export default async function Home() {
  // 1. Data Fetching
  const [categoriesRes, mealsRes, providersRes, sessionRes] = await Promise.all(
    [
      publicService.getCategories({ revalidate: 3600 }),
      publicService.getMeals({ limit: 3 }, { revalidate: 60 }),
      publicService.getProviders({ revalidate: 600 }),
      userService.getSession(),
    ],
  );

  const categories: ICategory[] = categoriesRes.data || [];
  const trendingMeals: IMeal[] = mealsRes.data || [];
  const topProviders: IProvider[] = providersRes.data?.slice(0, 4) || [];
  const user = sessionRes.data?.user;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <HomeHeroSection />

      <div className="relative z-20 bg-background">
        <HomeCategoriesSection categories={categories} />
        <HomeTrendingSection trendingMeals={trendingMeals} />
        <HomeProvidersSection providers={topProviders} />
        <HomeCtaSection user={user} />
      </div>
    </div>
  );
}
