import { AppSidebar } from "@/components/layout/app-sidebar";
import { Roles } from "@/constants/userRoles";
import { userService } from "@/services/userServices/user.service";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  adminSlot,
  providerSlot,
  customerSlot,
}: {
  adminSlot: React.ReactNode;
  providerSlot: React.ReactNode;
  customerSlot: React.ReactNode;
}) {
  const { data } = await userService.getSession();

  if (!data?.user) {
    redirect("/login");
  }

  const userRole = data.user.role;

  return (
    <div className="flex min-h-screen bg-background">
      {/* Custom Sidebar - Fixed width 72 (18rem) */}
      <AppSidebar user={{ role: userRole }} />

      {/* Main Content Area - Margin left to make room for fixed sidebar */}
      <div className="flex flex-1 flex-col ml-72">
        <header className="sticky top-0 z-30 flex h-16 items-center border-b border-border/10 bg-background/80 px-8 backdrop-blur-md">
          <div className="text-[10px] font-serif uppercase tracking-[0.3em] text-muted-foreground">
            Dashboard /{" "}
            <span className="text-primary italic">
              {userRole.toLowerCase()}
            </span>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          {userRole === Roles.admin && adminSlot}
          {userRole === Roles.provider && providerSlot}
          {userRole === Roles.customer && customerSlot}
        </main>
      </div>
    </div>
  );
}
