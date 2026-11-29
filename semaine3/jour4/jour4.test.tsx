import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import App from "./App";
import { cartCount, cartReducer, cartTotal, initialCart, type CartAction, type CartState } from "./cartReducer";
import { useCart } from "./CartContext";
import { products } from "./products";

const [stylo, cahier] = products as [(typeof products)[0], (typeof products)[0]];

function run(...actions: unknown[]): CartState {
  return actions.reduce<CartState>((s, a) => cartReducer(s, a as CartAction), initialCart);
}

describe("jour 4 : reducer", () => {
  it("add ajoute puis incrémente", () => {
    const state = run({ type: "add", product: stylo }, { type: "add", product: stylo }, { type: "add", product: cahier });
    expect(state.lines).toEqual([
      { product: stylo, qty: 2 },
      { product: cahier, qty: 1 },
    ]);
  });

  it("remove retire la ligne", () => {
    const state = run({ type: "add", product: stylo }, { type: "add", product: cahier }, { type: "remove", productId: stylo.id });
    expect(state.lines).toEqual([{ product: cahier, qty: 1 }]);
  });

  it("clear vide le panier", () => {
    const filled = run({ type: "add", product: stylo }, { type: "add", product: cahier });
    expect(filled.lines).toHaveLength(2);
    expect(cartReducer(filled, { type: "clear" } as unknown as CartAction).lines).toEqual([]);
  });

  it("increment ajoute 1 à la ligne", () => {
    const state = run({ type: "add", product: stylo }, { type: "increment", productId: stylo.id });
    expect(state.lines[0]?.qty).toBe(2);
  });

  it("ne modifie jamais l'état précédent", () => {
    const before = run({ type: "add", product: stylo });
    const snapshot = structuredClone(before);
    cartReducer(before, { type: "add", product: stylo });
    expect(before).toEqual(snapshot);
  });

  it("cartTotal et cartCount", () => {
    const state = run({ type: "add", product: stylo }, { type: "add", product: stylo }, { type: "add", product: cahier });
    expect(cartTotal(state)).toBe(9);
    expect(cartCount(state)).toBe(3);
  });
});

describe("jour 4 : contexte et écran", () => {
  it("useCart hors du provider lève l'erreur prévue", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useCart())).toThrow(/CartProvider/);
  });

  it("Ajouter et Retirer mettent le total à jour", async () => {
    render(<App />);
    // Les boutons « Ajouter » suivent l'ordre de products : Stylo, Cahier, Règle
    const [addStylo, addCahier] = screen.getAllByRole("button", { name: "Ajouter" });
    await userEvent.click(addStylo!);
    await userEvent.click(addStylo!);
    await userEvent.click(addCahier!);
    expect(screen.getByText(/Total : 9 €/)).toBeInTheDocument();

    await userEvent.click(screen.getAllByRole("button", { name: "Retirer" })[0]!);
    expect(screen.getByText(/Total : 5 €/)).toBeInTheDocument();
  });

  it("aucun useState dans le dossier (total et nombre sont calculés)", () => {
    const dir = dirname(fileURLToPath(import.meta.url));
    const files = readdirSync(dir).filter((f) => /\.tsx?$/.test(f) && !f.includes(".test."));
    for (const f of files) {
      expect(readFileSync(join(dir, f), "utf8"), f).not.toMatch(/useState/);
    }
  });
});
