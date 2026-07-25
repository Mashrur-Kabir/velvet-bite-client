import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import AdminUsersTable from "./AdminUsersTable";

const sampleUsers = [
  {
    id: "1",
    name: "Zara Martin",
    email: "zara@example.com",
    role: "PROVIDER",
    status: "ACTIVE",
    createdAt: "2026-01-15",
  },
  {
    id: "2",
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "CUSTOMER",
    status: "ACTIVE",
    createdAt: "2026-03-10",
  },
  {
    id: "3",
    name: "Bob Walker",
    email: "bob@example.com",
    role: "CUSTOMER",
    status: "BLOCKED",
    createdAt: "2025-12-05",
  },
];

describe("AdminUsersTable (spec-driven)", () => {
  it("renders an accessible user table with the required columns", () => {
    render(<AdminUsersTable users={sampleUsers} />);

    const table = screen.getByRole("table", { name: /user management/i });
    expect(table).toBeInTheDocument();

    ["Name", "Email", "Role", "Status", "Joined", "Actions"].forEach(
      (column) => {
        const header = screen.getByRole("columnheader", {
          name: new RegExp(column, "i"),
        });
        expect(header).toBeInTheDocument();
        expect(header).toHaveAttribute("scope", "col");
      },
    );
  });

  it("filters visible rows when searching by name or email", async () => {
    render(<AdminUsersTable users={sampleUsers} />);
    const searchInput = screen.getByRole("searchbox", { name: /search/i });

    await userEvent.clear(searchInput);
    await userEvent.type(searchInput, "bob");

    expect(screen.queryByText("Zara Martin")).not.toBeInTheDocument();
    expect(screen.queryByText("Alice Johnson")).not.toBeInTheDocument();
    expect(screen.getByText("Bob Walker")).toBeInTheDocument();
  });

  it("applies role and status filters to the displayed rows", async () => {
    render(<AdminUsersTable users={sampleUsers} />);

    const roleFilter = screen.getByLabelText(/role/i);
    const statusFilter = screen.getByLabelText(/status/i);

    await userEvent.selectOptions(roleFilter, "CUSTOMER");
    expect(screen.queryByText("Zara Martin")).not.toBeInTheDocument();
    expect(screen.getByText("Alice Johnson")).toBeInTheDocument();
    expect(screen.getByText("Bob Walker")).toBeInTheDocument();

    await userEvent.selectOptions(statusFilter, "BLOCKED");
    expect(screen.queryByText("Alice Johnson")).not.toBeInTheDocument();
    expect(screen.getByText("Bob Walker")).toBeInTheDocument();
  });

  it("supports sorting by name and joined date", async () => {
    render(<AdminUsersTable users={sampleUsers} />);

    const sortByName = screen.getByRole("button", { name: /sort by name/i });
    const sortByJoined = screen.getByRole("button", {
      name: /sort by joined/i,
    });

    await userEvent.click(sortByName);
    const rowsAfterNameSort = screen.getAllByRole("row").slice(1);
    expect(
      within(rowsAfterNameSort[0]).getByText(/alice johnson/i),
    ).toBeInTheDocument();

    await userEvent.click(sortByJoined);
    const rowsAfterDateSort = screen.getAllByRole("row").slice(1);
    expect(
      within(rowsAfterDateSort[0]).getByText(/bob walker/i),
    ).toBeInTheDocument();
  });

  it("shows an empty state when no users match filters", async () => {
    render(<AdminUsersTable users={sampleUsers} />);
    const searchInput = screen.getByRole("searchbox", { name: /search/i });

    await userEvent.clear(searchInput);
    await userEvent.type(searchInput, "missing@example.com");

    expect(
      screen.getByText(/no users found|no matching users/i),
    ).toBeInTheDocument();
  });

  it("allows keyboard focus on rows for accessibility", () => {
    render(<AdminUsersTable users={sampleUsers} />);

    const aliceRow = screen.getByText("Alice Johnson").closest("tr");
    expect(aliceRow).toHaveAttribute("tabindex", "0");

    aliceRow?.focus();
    expect(aliceRow).toHaveFocus();
  });
});
