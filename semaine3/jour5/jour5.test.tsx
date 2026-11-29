import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode, type ComponentType } from "react";
import { describe, expect, it, vi } from "vitest";
import { DeferredSearch } from "./DeferredSearch";
import { DirectSearch } from "./DirectSearch";
import { MountLogger } from "./MountLogger";

// "item-1999" correspond à item-1999 et item-19990 … item-19999 : 11 éléments
describe.each<[string, ComponentType]>([
  ["DirectSearch", DirectSearch],
  ["DeferredSearch", DeferredSearch],
])("jour 5 : %s", (_name, Component) => {
  it("filtre la liste de 20 000 éléments", async () => {
    render(<Component />);
    await userEvent.type(screen.getByLabelText("Recherche"), "item-1999");
    expect(screen.getByLabelText("Recherche")).toHaveValue("item-1999");
    await vi.waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(11));
  });
});

describe("jour 5 : MountLogger", () => {
  it("en StrictMode : monté, nettoyé, monté", () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    render(
      <StrictMode>
        <MountLogger />
      </StrictMode>,
    );
    expect(log.mock.calls.map((c) => c[0])).toEqual(["monté", "nettoyé", "monté"]);
    log.mockRestore();
  });
});
