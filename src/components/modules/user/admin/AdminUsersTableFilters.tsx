"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";

interface AdminUsersTableFiltersProps {
  searchTerm: string;
  roleFilter: string;
  statusFilter: string;
  sortValue: string;
  onSearchChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

export function AdminUsersTableFilters({
  searchTerm,
  roleFilter,
  statusFilter,
  sortValue,
  onSearchChange,
  onRoleChange,
  onStatusChange,
  onSortChange,
}: AdminUsersTableFiltersProps) {
  return (
    <div className="rounded-[2.5rem] border border-border/10 bg-card/60 p-6 shadow-xl shadow-primary/20">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-1 flex-col gap-2">
          <label htmlFor="admin-user-search" className="sr-only">
            Search users by name or email
          </label>
          <div className="flex gap-2">
            <Input
              id="admin-user-search"
              type="search"
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by name or email"
              aria-label="Search users"
              className="min-w-0"
            />
            <Button type="button" className="px-6">
              <Search className="mr-2 size-4" /> Search
            </Button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 md:w-[52%]">
          <div>
            <label htmlFor="admin-user-role" className="sr-only">
              Role filter
            </label>
            <select
              id="admin-user-role"
              value={roleFilter}
              onChange={(event) => onRoleChange(event.target.value)}
              aria-label="Filter by role"
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm text-foreground shadow-xs focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
            >
              <option value="">Any Role</option>
              <option value="CUSTOMER">Customer</option>
              <option value="PROVIDER">Provider</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>

          <div>
            <label htmlFor="admin-user-status" className="sr-only">
              Status filter
            </label>
            <select
              id="admin-user-status"
              value={statusFilter}
              onChange={(event) => onStatusChange(event.target.value)}
              aria-label="Filter by status"
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm text-foreground shadow-xs focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
            >
              <option value="">Any Status</option>
              <option value="ACTIVE">Active</option>
              <option value="PENDING">Pending</option>
              <option value="BLOCKED">Blocked</option>
            </select>
          </div>

          <div>
            <label htmlFor="admin-user-sort" className="sr-only">
              Sort order
            </label>
            <select
              id="admin-user-sort"
              value={sortValue}
              onChange={(event) => onSortChange(event.target.value)}
              aria-label="Sort users"
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm text-foreground shadow-xs focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
            >
              <option value="name:asc">Name ↑</option>
              <option value="name:desc">Name ↓</option>
              <option value="createdAt:asc">Joined ↑</option>
              <option value="createdAt:desc">Joined ↓</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground/60">
        <Filter className="size-4 text-primary" />
        <span>Use filters to narrow the user roster in real time.</span>
      </div>
    </div>
  );
}
