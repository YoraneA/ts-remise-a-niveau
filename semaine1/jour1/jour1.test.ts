import { describe, expect, it } from "vitest";
import { descriptionLength, finalPrice } from "./jour1.js";

describe("jour 1", () => {
  it("finalPrice applique la remise", () => {
    expect(finalPrice({ id: 1, name: "Stylo", price: 100, discountPercent: 20 })).toBe(80);
    expect(finalPrice({ id: 2, name: "Cahier", price: 10, discountPercent: 0 })).toBe(10);
  });

  it("descriptionLength gère la description absente", () => {
    expect(descriptionLength({ id: 1, name: "Stylo", price: 2, description: "Bleu" })).toBe(4);
    expect(descriptionLength({ id: 1, name: "Stylo", price: 2 })).toBe(0);
  });
});
