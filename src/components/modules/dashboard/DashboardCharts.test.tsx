import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import DashboardCharts from "./DashboardCharts";

const mockProps = {
  salesSeries: [
    { x: "2026-07-20", y: 100 },
    { x: "2026-07-21", y: 150 },
  ],
  orderCounts: [
    { label: "PLACED", value: 3 },
    { label: "DELIVERED", value: 7 },
  ],
  revenueByCategory: [
    { label: "Food", value: 500 },
    { label: "Drinks", value: 200 },
  ],
};

describe("DashboardCharts composition (spec-driven)", () => {
  it("renders composed charts and a hidden data summary for screen readers", () => {
    render(<DashboardCharts {...mockProps} />);

    // Ensure each chart's accessible SVG is present
    expect(
      screen.getByRole("img", { name: /sales over time/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /orders by status/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /revenue by category/i }),
    ).toBeInTheDocument();

    // Hidden data table summary (aria-hidden=false on a visually-hidden element)
    const summary = screen.getByRole("region", { name: /chart data summary/i });
    expect(summary).toBeInTheDocument();
  });
});
