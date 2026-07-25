"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "../../ui/input";
import { Button } from "../../ui/button";
import { cn } from "../../../lib/utils";

export default function MealsFilterBar() {
  const router = useRouter();
  const [term, setTerm] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(window.location.search);
    if (term.trim()) {
      params.set("search", term.trim());
    } else {
      params.delete("search");
    }
    // Reset to first page when searching
    params.delete("page");
    router.push(`/meals?${params.toString()}`);
  };

  const handleLimitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(window.location.search);
    params.set("limit", e.target.value);
    params.delete("page");
    router.push(`/meals?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className={cn("flex items-center gap-2")}>
      <div className="flex-1">
        <label className="sr-only">Search</label>
        <Input
          aria-label="Search meals"
          placeholder="Search for meals..."
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
      </div>

      <select
        aria-label="Page size"
        onChange={handleLimitChange}
        className="bg-transparent border rounded px-3 py-2 text-sm text-foreground/90"
      >
        <option value="12">12 / page</option>
        <option value="24">24 / page</option>
        <option value="48">48 / page</option>
      </select>

      <Button type="submit" className="px-6">
        Search
      </Button>
    </form>
  );
}
