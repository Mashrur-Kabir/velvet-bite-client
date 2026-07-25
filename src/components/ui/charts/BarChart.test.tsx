import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import BarChart from "./BarChart";

const sampleData = [
  { label: "PLACED", value: 5 },
  { label: "DELIVERED", value: 10 },
];

describe("BarChart (spec-driven)", () => {
  it("renders an SVG and uses the provided accessible label", () => {
    render(<BarChart data={sampleData} ariaLabel="Orders by status" />);
    const svg = screen.getByRole("img", { name: /orders by status/i });
    expect(svg).toBeInTheDocument();
    expect(svg.tagName.toLowerCase()).toBe("svg");
  });

  it("shows tooltip on keyboard interaction with a bar", async () => {
    render(<BarChart data={sampleData} ariaLabel="Orders by status" />);
    const bar = screen.getByTestId("chart-bar-0");
    await userEvent.tab();
    bar.focus();
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip).toBeVisible();
    expect(tooltip).toHaveTextContent(/5/);
  });
});
