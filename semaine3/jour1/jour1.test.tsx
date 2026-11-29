import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import App from "./App";

describe("jour 1", () => {
  it("le compteur incrémente", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "A : 0" }));
    expect(screen.getByRole("button", { name: "A : 1" })).toBeInTheDocument();
  });

  it("après Inverser, le compteur à 3 suit A", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    render(<App />);
    const a = screen.getByRole("button", { name: "A : 0" });
    for (let i = 0; i < 3; i++) await userEvent.click(a);
    await userEvent.click(screen.getByRole("button", { name: "Inverser" }));

    const counters = screen.getAllByRole("button", { name: /^[AB] : \d+$/ });
    expect(counters.map((b) => b.textContent)).toEqual(["B : 0", "A : 3"]);
  });

  it("Counter appelle console.log('render', label)", () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    render(<App />);
    expect(log).toHaveBeenCalledWith("render", "A");
    expect(log).toHaveBeenCalledWith("render", "B");
  });
});
