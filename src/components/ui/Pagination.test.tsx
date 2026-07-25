import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect, beforeEach } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

import Pagination from "./Pagination";

describe("Pagination", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders page buttons and navigates when next is clicked", () => {
    render((<Pagination page={1} totalPages={3} />) as any);

    // Expect a button for page 2 to exist
    const next = screen.getByRole("button", { name: /next|>/i });
    fireEvent.click(next);

    const { useRouter } = require("next/navigation");
    const push = useRouter().push as any;
    const calledWith = push.mock.calls.flat().join(" ");
    expect(calledWith).toMatch(/page=2/);
  });

  it("renders current page as aria-current", () => {
    render((<Pagination page={2} totalPages={5} />) as any);
    const current = screen.getByRole("button", { name: /2/ });
    expect(current).toHaveAttribute("aria-current", "true");
  });
});
