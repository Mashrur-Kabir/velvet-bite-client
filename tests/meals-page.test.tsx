import React from "react";
import { vi, describe, it, expect, beforeEach } from "vitest";

// Mock the publicService module used by the meals page
vi.mock("@/services/publicServices/public.service", () => ({
  publicService: {
    getCategories: vi.fn(async () => ({ data: [] })),
    getMeals: vi.fn(async (params: any) => ({
      data: [],
      meta: {
        page: params.page || 1,
        limit: params.limit || 12,
        total: 0,
        totalPages: 0,
      },
    })),
  },
}));

import MealsPage from "@/app/(commonLayouts)/meals/page";

describe("Meals page server data fetching", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("calls publicService.getMeals with search and page params from searchParams", async () => {
    const searchParams = Promise.resolve({ search: "salad", page: 2 });
    await MealsPage({ searchParams } as any);

    const {
      publicService,
    } = require("@/services/publicServices/public.service");
    expect(publicService.getMeals).toHaveBeenCalled();
    const calledWith = publicService.getMeals.mock.calls[0][0];
    expect(calledWith.search).toBe("salad");
    expect(calledWith.page).toBe(2);
  });
});
