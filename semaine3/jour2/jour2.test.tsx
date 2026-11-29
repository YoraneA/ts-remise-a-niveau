import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode, type ComponentType } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BadFilteredList } from "./BadFilteredList";
import { Clock } from "./Clock";
import { GoodFilteredList } from "./GoodFilteredList";

async function rendersPerKeystroke(Component: ComponentType, marker: string) {
  const log = vi.spyOn(console, "log").mockImplementation(() => {});
  render(<Component />);
  log.mockClear();
  await userEvent.type(screen.getByLabelText("Recherche"), "a");
  const count = log.mock.calls.filter((args) => args.join(" ") === marker).length;
  const items = screen.getAllByRole("listitem").map((li) => li.textContent);
  log.mockRestore();
  return { count, items };
}

describe("jour 2 : liste filtrée", () => {
  it("les deux versions affichent la même liste", async () => {
    const bad = await rendersPerKeystroke(BadFilteredList, "render BadFilteredList");
    document.body.innerHTML = "";
    const good = await rendersPerKeystroke(GoodFilteredList, "render GoodFilteredList");
    expect(good.items.length).toBeGreaterThan(0);
    expect(good.items.length).toBeLessThan(20);
    expect(bad.items).toEqual(good.items);
  });

  it("la bonne version fait un rendu de moins par frappe", async () => {
    const bad = await rendersPerKeystroke(BadFilteredList, "render BadFilteredList");
    document.body.innerHTML = "";
    const good = await rendersPerKeystroke(GoodFilteredList, "render GoodFilteredList");
    expect(good.count).toBe(1);
    expect(bad.count).toBe(good.count + 1);
  });
});

describe("jour 2 : horloge", () => {
  afterEach(() => vi.useRealTimers());

  it("en StrictMode, affiche 3 après 3 secondes (le cleanup évite le double intervalle)", () => {
    vi.useFakeTimers();
    render(
      <StrictMode>
        <Clock />
      </StrictMode>,
    );
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.getByText("Secondes : 3")).toBeInTheDocument();
  });
});
