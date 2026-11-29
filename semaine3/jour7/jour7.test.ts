import { describe, expect, it } from "vitest";
import { initialItems } from "./data";
import { moveItem } from "./moveItem";

describe("jour 7 : moveItem", () => {
  const span = { start: 1000, end: 2000 };

  it("déplace l'item vers l'autre ligne avec sa nouvelle plage", () => {
    const next = moveItem(initialItems, "item-1", "row-2", span);
    expect(next.find((i) => i.id === "item-1")).toEqual({ id: "item-1", rowId: "row-2", span });
    expect(next).toHaveLength(3);
  });

  it("ne modifie pas le tableau ni l'item d'origine", () => {
    const snapshot = structuredClone(initialItems);
    const frozen = Object.freeze(initialItems.map((i) => Object.freeze({ ...i, span: Object.freeze({ ...i.span }) })));
    const next = moveItem(frozen, "item-1", "row-2", span);
    expect(next).not.toBe(frozen);
    expect(initialItems).toEqual(snapshot);
  });

  it("garde la même référence pour les autres items", () => {
    const next = moveItem(initialItems, "item-1", "row-2", span);
    expect(next[1]).toBe(initialItems[1]);
    expect(next[2]).toBe(initialItems[2]);
  });
});
