import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect, beforeEach } from "vitest";

// Mock the Next router used by the component
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

// Component under test (expected to be created by implementation)
import MealsFilterBar from "./MealsFilterBar";

describe("MealsFilterBar", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders a search input and submits updates the URL with `search` param", () => {
    const { container } = render(<MealsFilterBar />);

    // We expect a visible search input with a placeholder similar to the hero search
    const input = screen.getByPlaceholderText(/search for meals|search/i);
    fireEvent.change(input, { target: { value: "salad" } });

    // submit the form
    const form = container.querySelector("form");
    expect(form).toBeTruthy();
    fireEvent.submit(form as HTMLFormElement);

    // Router push should have been called at least once with a query containing 'search=salad'
    const { useRouter } = require("next/navigation");
    const push = useRouter().push as any;
    const calledWith = push.mock.calls.flat().join(" ");
    expect(calledWith).toMatch(/search=salad/);
  });

  it("allows changing page size and updates the URL with `limit` param", () => {
    render(<MealsFilterBar />);

    // Page size selector should be present (aria-label or label expected)
    const select = screen.getByLabelText(/page size|per page|limit/i);
    fireEvent.change(select, { target: { value: "24" } });

    const { useRouter } = require("next/navigation");
    const push = useRouter().push as any;
    const calledWith = push.mock.calls.flat().join(" ");
    expect(calledWith).toMatch(/limit=24|perPage=24/);
  });
});
