import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import LineChart from "./LineChart";

const sampleData = [
  { x: "2026-07-20", y: 100 },
  { x: "2026-07-21", y: 150 },
];

describe("LineChart (spec-driven)", () => {
  it("renders an accessible SVG with the provided label", () => {
    render(<LineChart data={sampleData} ariaLabel="Sales over time" />);
    const svg = screen.getByRole("img", { name: /sales over time/i });
    expect(svg).toBeInTheDocument();
    expect(svg.tagName.toLowerCase()).toBe("svg");
  });

  it("shows an accessible tooltip when a data point receives focus", async () => {
    render(<LineChart data={sampleData} ariaLabel="Sales over time" />);

    // Contract: chart should expose focusable data points with testids `chart-point-{index}`
    const point = screen.getByTestId("chart-point-0");
    point.focus();

    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip).toBeInTheDocument();
    expect(tooltip).toHaveTextContent(/100/);
  });
});
