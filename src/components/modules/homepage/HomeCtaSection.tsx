import { IUser } from "@/types";
import { Button } from "@/components/ui/button";
import { LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { Roles } from "@/constants/userRoles";

interface HomeCtaSectionProps {
  user: IUser | null | undefined;
}

export function HomeCtaSection({ user }: HomeCtaSectionProps) {
  return (
    <section className="container mx-auto px-6 py-24">
      <div className="rounded-[3rem] bg-primary/10 p-12 md:p-20 text-foreground shadow-xl shadow-border/30 text-center relative overflow-hidden">
        <h2 className="relative z-10 mb-6 text-4xl font-bold md:text-6xl font-serif">
          {user ? `Welcome Back, ${user.name}` : "Join the Velvet Community"}
        </h2>
        <p className="relative z-10 mb-12 text-muted-foreground/70 text-lg md:text-xl max-w-2xl mx-auto">
          {user?.role === Roles.admin &&
            "The platform governance awaits your orchestration."}
          {user?.role === Roles.provider &&
            "Your kitchen is ready for new masterpieces."}
          {user?.role === Roles.customer &&
            "Ready for your next culinary investment?"}
          {!user &&
            "Whether you are a foodie or a provider, we have a place for you."}
        </p>

        <div className="relative z-10 flex flex-wrap justify-center gap-6">
          {user ? (
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-amber-900 hover:text-white/80 rounded-full px-12 py-7 text-[14px] font-bold shadow-xl group"
            >
              <Link
                href={
                  user.role === Roles.admin
                    ? "/admin-dashboard"
                    : user.role === Roles.provider
                      ? "/provider-dashboard"
                      : "/dashboard"
                }
              >
                <LayoutDashboard className="mr-2 size-5" /> Go to Dashboard
              </Link>
            </Button>
          ) : (
            <>
              <Button
                asChild
                size="lg"
                className="group relative overflow-hidden text-primary-foreground bg-primary/90 hover:bg-primary hover:text-primary-foreground rounded-full px-12 py-7 text-[15px] font-bold shadow-lg transition-all duration-300 active:scale-95 border-none min-w-[240px]"
              >
                <Link href="/register">
                  <span className="relative flex items-center transition-all duration-300 group-hover:translate-x-4">
                    Start Ordering
                    <span className="ml-2 size-5 opacity-0" />
                  </span>
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full px-12 py-7 text-[15px] font-bold border-2 border-border/40 text-muted-foreground bg-transparent hover:bg-foreground/10 hover:text-foreground transition-all duration-300 min-w-[240px]"
              >
                <Link href="/register">Join as Provider</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
