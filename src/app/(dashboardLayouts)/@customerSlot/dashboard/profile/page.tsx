import {
  getMyOrdersAction,
  getMyProfileAction,
} from "@/actions/customer.action"; // Import your user service
import IdentityHub from "@/components/modules/user/customer/updateProfile/IdentityHub";
import { Star, PackageCheck, ShieldAlert, ArrowRight } from "lucide-react";
import Link from "next/link";

export default async function ProfilePage() {
  // 1. Parallel Fetch: Orders and Profile Identity
  const [ordersRes, profileRes] = await Promise.all([
    getMyOrdersAction(),
    getMyProfileAction(),
  ]);

  const orders = ordersRes.data || [];
  const user = profileRes.data;

  // Filtering logic for delivered items only
  const reviewableOrders =
    orders?.filter((o) => o.status === "DELIVERED") || [];

  return (
    <div className="max-w-6xl mx-auto space-y-16 pb-20 px-6">
      {/* 1. Header: Balanced and Elegant */}
      <header className="animate-velvet-title space-y-6 mt-16 text-center max-w-2xl mx-auto flex flex-col items-center">
        <div className="space-y-3">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground tracking-tight">
            Manage Your <span className="text-primary italic">Profile</span>
          </h1>
          <p className="text-foreground/40 text-sm leading-relaxed uppercase tracking-[0.2em] font-medium">
            Securely handle your culinary experience.
          </p>
        </div>

        {/* --- Update Profile Navigation --- */}
        <Link
          href="/dashboard/profile/update-profile"
          className="mt-4 group relative px-8 py-3 rounded-full bg-primary/10 border border-primary/20 text-primary hover:bg-primary hover:text-white transition-all duration-500 overflow-hidden shadow-lg hover:shadow-primary/20"
        >
          <div className="flex items-center gap-2 relative z-10">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold">
              Update Identity
            </span>
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform"
            />
          </div>
          {/* Animated background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/10 to-primary/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </Link>

        <div className="h-px w-60 bg-gradient-to-r from-transparent via-foreground/40 to-transparent mx-auto mt-6" />
      </header>
      {/* 2. Main content: Centered Grid */}
      <main className="max-w-4xl mx-auto space-y-20">
        {/* --- IDENTITY HUB SECTION --- */}
        {/* Pass the dynamic user data from the backend */}
        {user && <IdentityHub user={user} />}

        {/* --- AWAITING REFLECTION SECTION --- */}
        <section className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/10 pb-6">
            <div className="space-y-1">
              <h2 className="flex items-center gap-3 font-serif text-3xl text-foreground">
                <PackageCheck className="text-foreground size-8" /> Awaiting
                Reviews
              </h2>
              <p className="text-foreground/30 text-xs italic ml-11">
                Items delivered and ready for your critique.
              </p>
            </div>

            <Link
              href="/dashboard/profile/my-reviews"
              className="group relative flex items-center gap-2 px-4 py-2 overflow-hidden"
            >
              <span className="relative z-10 text-[10px] uppercase tracking-[0.3em] font-bold text-foreground group-hover:text-foreground transition-colors duration-500">
                View All Reviews
              </span>
              <ArrowRight className="relative z-10 size-4 text-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all duration-500" />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 rounded-lg transition-all duration-500 scale-90 group-hover:scale-100" />
            </Link>
          </div>

          <div className="grid gap-6">
            {reviewableOrders.length > 0 ? (
              reviewableOrders.map((order, index) => (
                <div
                  key={order.id}
                  className="animate-metadata group relative p-8 bg-card/40 border border-border/5 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-center transition-all duration-700 hover:bg-primary/10 hover:border-border/20 hover:shadow-2xl hover:shadow-foreground/5"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-foreground/0 via-foreground/[0.02] to-foreground/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 rounded-[2.5rem]" />

                  <div className="flex gap-6 items-center mb-6 md:mb-0 relative z-10">
                    <div className="size-16 rounded-2xl bg-card/40 border border-border/10 flex items-center justify-center text-foreground shadow-inner group-hover:border-border/40 transition-all duration-500">
                      <Star
                        size={28}
                        className="group-hover:rotate-[72deg] group-hover:scale-110 transition-all duration-700 ease-out"
                      />
                    </div>
                    <div>
                      <p className="text-foreground font-serif text-xl font-bold group-hover:text-foreground transition-colors">
                        {order.items[0]?.meal?.name}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="size-1 rounded-full bg-foreground/40" />
                        <p className="text-[10px] text-foreground/40 uppercase tracking-widest font-bold">
                          Delivered{" "}
                          {new Date(order.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/dashboard/profile/create-review?mealId=${order.items[0]?.meal?.id}`}
                    className="relative z-10 w-full md:w-auto text-center px-10 py-4 rounded-full bg-card border border-border/20 text-[10px] text-foreground hover:bg-foreground hover:text-card hover:scale-105 active:scale-95 transition-all duration-500 font-semibold uppercase tracking-[0.25em] shadow-lg overflow-hidden"
                  >
                    Share Review
                  </Link>
                </div>
              ))
            ) : (
              <div className="py-24 px-6 rounded-[3rem] border border-dashed border-border/10 flex flex-col items-center justify-center text-center bg-card/10 transition-colors hover:bg-card/20 group">
                <ShieldAlert className="size-12 text-foreground/10 mb-4 group-hover:text-foreground/20 transition-colors duration-500" />
                <p className="text-foreground/20 font-serif text-lg italic">
                  No deliveries are currently awaiting reviews.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Security Footer */}
        <footer className="pt-12 border-t border-border/5 flex flex-col items-center gap-4">
          <p className="text-[9px] text-foreground/10 uppercase tracking-[0.6em] font-bold">
            Velvet Kitchen Security Protocol v2.0
          </p>
        </footer>
      </main>
    </div>
  );
}
