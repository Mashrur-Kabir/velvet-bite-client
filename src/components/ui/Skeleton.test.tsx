import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { SkeletonCard } from "@/components/ui/SkeletonCard";
import { SkeletonGrid } from "@/components/ui/SkeletonGrid";
import { SkeletonSection } from "@/components/ui/SkeletonSection";

describe("Skeleton UI components", () => {
  it("renders a SkeletonCard with the expected wrapper", () => {
    render(<SkeletonCard />);

    expect(screen.getByTestId("skeleton-card")).toBeInTheDocument();
  });

  it("renders the requested number of SkeletonCard items in SkeletonGrid", () => {
    render(<SkeletonGrid count={5} />);

    expect(screen.getAllByTestId("skeleton-card")).toHaveLength(5);
  });

  it("renders a SkeletonSection placeholder", () => {
    render(<SkeletonSection />);

    expect(
      screen.getByRole("region", { name: /loading section/i }),
    ).toBeInTheDocument();
  });
});
