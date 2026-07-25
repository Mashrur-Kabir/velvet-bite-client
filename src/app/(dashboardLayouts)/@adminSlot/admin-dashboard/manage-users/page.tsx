import { getAllUsersAction } from "@/actions/admin.action";
import AdminUsersTable from "@/components/modules/user/admin/AdminUsersTable";
import { MessageSquare } from "lucide-react";
import Link from "next/link";

export default async function ManageUsersPage() {
  const { data: users } = await getAllUsersAction();
  const userList = users || [];

  return (
    <div className="max-w-7xl mx-auto py-16 px-6 space-y-16">
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-2">
          <h1 className="text-5xl font-serif font-bold text-cream tracking-tight">
            Platform <span className="text-primary italic">Velvet Family</span>
          </h1>
          <p className="text-muted-foreground uppercase tracking-[0.4em] text-[10px] font-bold">
            User Management & Governance
          </p>
        </div>

        <Link
          href="/admin-dashboard/manage-users/all-reviews"
          className="flex items-center gap-3 px-8 h-14 rounded-full bg-card/40 border border-primary/20 text-primary font-bold hover:bg-primary hover:text-primary-foreground transition-all uppercase tracking-widest text-[10px] shadow-xl shadow-primary/5 group"
        >
          <MessageSquare
            size={16}
            className="group-hover:rotate-12 transition-transform"
          />
          Audit All Feedback
        </Link>
      </header>

      <AdminUsersTable users={userList} />
    </div>
  );
}
