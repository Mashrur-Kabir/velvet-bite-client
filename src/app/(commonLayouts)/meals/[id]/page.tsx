import { publicService } from "@/services/publicServices/public.service";
import { userService } from "@/services/userServices/user.service"; // Adjust based on your actual path
import Image from "next/image";
import { notFound } from "next/navigation";
import { Star, ChefHat, ArrowRight, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Roles } from "@/constants/userRoles";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MealDetailsPage({ params }: Props) {
  const { id } = await params;

  // 1. Parallel Data & Session Orchestration
  const [mealRes, sessionRes] = await Promise.all([
    publicService.getMealById(id),
    userService.getSession(),
  ]);

  const { data: meal, error } = mealRes;
  const user = sessionRes.data?.user;

  if (error || !meal) {
    return notFound();
  }

  // 2. Logic for Order Gateway Visibility
  const isAdminOrProvider =
    user?.role === Roles.admin || user?.role === Roles.provider;
  const showOrderButton = !isAdminOrProvider;

  // 3. Logic for Redirect Target
  const targetUrl = user ? `/meals/${id}/order-meal` : "/login";

  return (
    <div className="min-h-screen bg-background pt-20 pb-28">
      <div className="container mx-auto px-6 relative">
        {/* --- NAVIGATION: BACK BUTTON --- */}
        <Link
          href="/meals"
          className="inline-flex items-center gap-2 mb-12 text-[12px] uppercase font-bold tracking-[0.3em] text-cream/40 hover:text-cream transition-all duration-300 group animate-metadata"
        >
          <ChevronLeft
            size={20}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Return to meals
        </Link>

        {/* --- MAIN LAYOUT WRAPPER --- */}
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* 1. IMAGE CONTAINER */}
          <div className="animate-velvet-title relative h-[500px] lg:h-[700px] w-full lg:w-1/2 rounded-[3rem] overflow-hidden shadow-xl shadow-border/20 border border-border/20 sticky top-32">
            <Image
              src={meal.imageUrl}
              alt={meal.name}
              fill
              priority
              className="object-cover transition-transform duration-[2s] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F0D]/60 via-transparent to-transparent" />

            <div
              className="absolute bottom-8 left-8 bg-card/90 backdrop-blur-md px-6 py-3 rounded-full border border-border/20 flex items-center gap-2 animate-metadata"
              style={{ animationDelay: "0.8s" }}
            >
              <Star className="size-4 text-foreground" />
              <span className="text-foreground font-bold">
                {meal.avgRating}
              </span>
              <span className="text-muted-foreground text-xs ml-1 font-medium cursor-pointer">
                ({meal.totalReviews} Reviews)
              </span>
            </div>
          </div>

          {/* 2. CONTENT AREA */}
          <div className="flex-1 space-y-12 py-4">
            <div className="space-y-6">
              <div className="space-y-3">
                <span
                  className="animate-metadata inline-block text-primary font-serif uppercase tracking-[0.4em] text-xs font-bold"
                  style={{ animationDelay: "0.4s" }}
                >
                  {meal.category.name}
                </span>
                <h1 className="animate-velvet-title text-6xl md:text-8xl font-serif font-bold text-foreground tracking-tighter leading-[0.9]">
                  {meal.name}
                </h1>
              </div>

              <p
                className="animate-metadata text-2xl text-muted-foreground/70 font-serif italic leading-relaxed"
                style={{ animationDelay: "0.6s" }}
              >
                ‟{meal.description}”
              </p>
            </div>

            {/* Pricing & Provider Block */}
            <div
              className="animate-metadata flex flex-wrap items-center gap-10 pt-4"
              style={{ animationDelay: "0.8s" }}
            >
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-caramel/40 font-bold mb-1">
                  Price
                </span>
                <span className="text-5xl font-bold text-cream font-serif">
                  ${meal.price}
                </span>
              </div>
              <div className="h-16 w-px bg-primary/20 hidden md:block" />
              <div className="flex items-center gap-5 bg-card/80 p-6 rounded-[2.5rem] border border-border/20">
                <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <ChefHat className="size-7" />
                </div>
                <div>
                  <p className="text-[10px] uppercase text-caramel/40 font-bold tracking-widest">
                    The Kitchen
                  </p>
                  <p className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {meal.provider.name}
                  </p>
                </div>
              </div>
            </div>

            {/* 3. DYNAMIC ORDER GATEWAY */}
            {showOrderButton && (
              <div
                className="animate-metadata pt-10"
                style={{ animationDelay: "1s" }}
              >
                <Link href={targetUrl} className="block w-full">
                  <button className="group relative w-full bg-cream py-8 rounded-full font-serif font-bold text-2xl text-foreground shadow-lg shadow-border/20 transition-all duration-500 ease-out hover:bg-primary hover:text-white hover:scale-[1.02] hover:shadow-xl overflow-hidden transform-gpu will-change-transform antialiased">
                    <span className="relative z-10 flex items-center justify-center gap-4">
                      {user ? "Place Your Order" : "Login to Order"}
                      <ArrowRight className="size-7 transition-transform group-hover:translate-x-3" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
