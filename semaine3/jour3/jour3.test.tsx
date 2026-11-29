import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { List } from "./List";
import { renderCounts, resetRenderCounts } from "./renderCounter";

describe("jour 3", () => {
  it("affiche 1 000 lignes", () => {
    render(<List />);
    expect(screen.getAllByRole("listitem")).toHaveLength(1000);
    expect(renderCounts.size).toBe(1000);
  });

  it("un clic sélectionne la ligne", async () => {
    render(<List />);
    await userEvent.click(screen.getByText("Ligne 5"));
    expect(screen.getByText("Ligne 5").closest("li")).toHaveAttribute("aria-selected", "true");
  });

  it("seules les lignes dont la sélection change se re-rendent", async () => {
    render(<List />);

    resetRenderCounts();
    await userEvent.click(screen.getByText("Ligne 5"));
    expect([...renderCounts.keys()]).toEqual([5]);

    resetRenderCounts();
    await userEvent.click(screen.getByText("Ligne 8"));
    expect([...renderCounts.keys()].sort((a, b) => a - b)).toEqual([5, 8]);
  });
});
