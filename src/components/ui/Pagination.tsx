"use client";

import React from "react";
import { useRouter } from "next/navigation";

interface Props {
  page: number;
  totalPages: number;
}

export default function Pagination({ page, totalPages }: Props) {
  const router = useRouter();

  if (totalPages <= 1) return null;

  const goto = (p: number) => {
    const params = new URLSearchParams(window.location.search);
    if (p <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(p));
    }
    router.push(`/meals?${params.toString()}`);
  };

  const pages = [] as number[];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <nav aria-label="Pagination" className="mt-8 flex items-center gap-2">
      <button
        aria-label="Previous page"
        onClick={() => goto(Math.max(1, page - 1))}
        className="px-3 py-2 rounded border"
      >
        Prev
      </button>

      {start > 1 && (
        <button onClick={() => goto(1)} className="px-3 py-2 rounded border">
          1
        </button>
      )}

      {start > 2 && <span className="px-2">…</span>}

      {pages.map((p) => (
        <button
          key={p}
          aria-current={p === page ? "true" : undefined}
          onClick={() => goto(p)}
          className={`px-3 py-2 rounded border ${p === page ? "bg-primary text-white" : ""}`}
        >
          {p}
        </button>
      ))}

      {end < totalPages - 1 && <span className="px-2">…</span>}

      {end < totalPages && (
        <button
          onClick={() => goto(totalPages)}
          className="px-3 py-2 rounded border"
        >
          {totalPages}
        </button>
      )}

      <button
        aria-label="Next page"
        onClick={() => goto(Math.min(totalPages, page + 1))}
        className="px-3 py-2 rounded border"
      >
        Next
      </button>
    </nav>
  );
}
