import { describe, expect, it } from "vitest";
import { computeTotal, items } from "./jour5.js";

describe("jour 5", () => {
  it("renvoie 22", () => {
    expect(computeTotal(items)).toBe(22);
  });

  it("ne modifie pas items", () => {
    const before = structuredClone(items);
    computeTotal(items);
    expect(items).toEqual(before);
    expect(items[0]?.price).toBe(2);
  });

  it("fonctionne sur des objets gelés (aucune mutation possible)", () => {
    const frozen = Object.freeze(items.map((i) => Object.freeze({ ...i })));
    expect(computeTotal(frozen)).toBe(22);
  });
});
