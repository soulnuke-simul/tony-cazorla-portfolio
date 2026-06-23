import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ProjectFilter } from "@/components/projects/project-filter";
import { projects } from "@/data/projects";

describe("ProjectFilter", () => {
  it("filters projects without navigation", async () => {
    const user = userEvent.setup();
    render(<ProjectFilter projects={projects} />);

    expect(
      screen.getByText("Real-Time Sales Analytics Pipeline"),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Analytics" }));

    expect(screen.getByText("Customer Behavior Analytics")).toBeInTheDocument();
    expect(
      screen.getByText("Executive Exceptions Dashboard"),
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(
        screen.queryByText("Real-Time Sales Analytics Pipeline"),
      ).not.toBeInTheDocument();
    });
  });
});
