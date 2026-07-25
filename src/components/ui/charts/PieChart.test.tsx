import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import PieChart from "./PieChart";

const sampleData = [
  { label: "Food", value: 500 },
  { label: "Drinks", value: 200 },
];

describe("PieChart (spec-driven)", () => {
  it("renders an SVG and exposes the accessible label", () => {
    render(<PieChart data={sampleData} ariaLabel="Revenue by category" />);
    const svg = screen.getByRole("img", { name: /revenue by category/i });
    expect(svg).toBeInTheDocument();
    expect(svg.tagName.toLowerCase()).toBe("svg");
  });

  it("focuses a slice and reveals an accessible tooltip", async () => {
    render(<PieChart data={sampleData} ariaLabel="Revenue by category" />);
    const slice = screen.getByTestId("chart-slice-0");
    await userEvent.tab();
    slice.focus();
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip).toBeVisible();
    expect(tooltip).toHaveTextContent(/500/);
  });
});
