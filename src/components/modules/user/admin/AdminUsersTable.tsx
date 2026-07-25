"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { IUser } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AdminUsersTableFilters } from "@/components/modules/user/admin/AdminUsersTableFilters";

interface AdminUsersTableProps {
  users: IUser[];
}

export default function AdminUsersTable({ users }: AdminUsersTableProps) {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "createdAt">("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const filteredUsers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const filtered = users.filter((user) => {
      const matchesSearch =
        !normalizedSearch ||
        user.name.toLowerCase().includes(normalizedSearch) ||
        user.email.toLowerCase().includes(normalizedSearch);

      const matchesRole = !role || user.role === role;
      const matchesStatus = !status || user.status === status;

      return matchesSearch && matchesRole && matchesStatus;
    });

    return filtered.sort((first, second) => {
      if (sortBy === "name") {
        const result = first.name.localeCompare(second.name);
        return sortOrder === "asc" ? result : -result;
      }

      const firstDate = new Date(first.createdAt).getTime();
      const secondDate = new Date(second.createdAt).getTime();
      const result = firstDate - secondDate;
      return sortOrder === "asc" ? result : -result;
    });
  }, [users, search, role, status, sortBy, sortOrder]);

  return (
    <section className="space-y-8">
      <AdminUsersTableFilters
        searchTerm={search}
        roleFilter={role}
        statusFilter={status}
        sortValue={`${sortBy}:${sortOrder}`}
        onSearchChange={setSearch}
        onRoleChange={setRole}
        onStatusChange={setStatus}
        onSortChange={(newValue) => {
          const [nextSortBy, nextSortOrder] = newValue.split(":") as [
            "name" | "createdAt",
            "asc" | "desc",
          ];
          setSortBy(nextSortBy);
          setSortOrder(nextSortOrder);
        }}
      />

      {filteredUsers.length === 0 ? (
        <div className="rounded-[2.5rem] border border-dashed border-border/10 bg-card/30 p-16 text-center text-muted-foreground/60">
          <p className="text-lg font-serif italic">
            No users found for the current filters.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[2.5rem] border border-border/10 bg-card/80 shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/5 px-6 py-4 bg-card/60">
            <div className="text-sm text-muted-foreground/60">
              {filteredUsers.length} users found
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSortBy("name");
                  setSortOrder("asc");
                }}
                aria-label="Sort by name"
              >
                Sort by Name
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSortBy("createdAt");
                  setSortOrder("asc");
                }}
                aria-label="Sort by joined"
              >
                Sort by Joined
              </Button>
            </div>
          </div>

          <table
            className="min-w-full border-separate border-spacing-0 text-left"
            aria-label="Admin user management table"
          >
            <caption className="sr-only">Admin user management table</caption>
            <thead className="bg-card/60">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-4 text-xs uppercase tracking-[0.35em] text-cream/50"
                >
                  Name
                </th>
                <th
                  scope="col"
                  className="px-6 py-4 text-xs uppercase tracking-[0.35em] text-cream/50"
                >
                  Email
                </th>
                <th
                  scope="col"
                  className="px-6 py-4 text-xs uppercase tracking-[0.35em] text-cream/50"
                >
                  Role
                </th>
                <th
                  scope="col"
                  className="px-6 py-4 text-xs uppercase tracking-[0.35em] text-cream/50"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-6 py-4 text-xs uppercase tracking-[0.35em] text-cream/50"
                >
                  Joined
                </th>
                <th
                  scope="col"
                  className="px-6 py-4 text-xs uppercase tracking-[0.35em] text-cream/50 text-right"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  tabIndex={0}
                  className={cn(
                    "border-t border-cream/5 transition-colors duration-300 hover:bg-[#2D1B16]/50 focus-within:bg-[#2D1B16]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                  )}
                >
                  <td className="px-6 py-5 align-top">
                    <div className="space-y-1">
                      <p className="font-semibold text-cream">{user.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {user.role}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-5 align-top text-sm text-cream/70 break-words">
                    {user.email}
                  </td>
                  <td className="px-6 py-5 align-top text-sm text-cream/70">
                    {user.role}
                  </td>
                  <td className="px-6 py-5 align-top">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.25em]",
                        user.status === "ACTIVE"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : user.status === "PENDING"
                            ? "bg-amber-500/15 text-amber-300"
                            : "bg-rose-500/15 text-rose-300",
                      )}
                    >
                      {user.status || "UNKNOWN"}
                    </span>
                  </td>
                  <td className="px-6 py-5 align-top text-sm text-cream/70">
                    {new Date(user.createdAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-5 align-top text-right">
                    <div className="flex flex-col items-end gap-3">
                      <Link
                        href={`/admin-dashboard/manage-users/reviews?userId=${user.id}`}
                        className="text-[11px] uppercase tracking-[0.3em] font-bold text-primary hover:text-primary-foreground"
                      >
                        Audit Reviews
                      </Link>
                      <button
                        type="button"
                        className="rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-[11px] uppercase tracking-[0.3em] font-bold text-primary transition hover:bg-primary/20"
                      >
                        Permissions
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
