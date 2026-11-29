import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { customersOver25, orders, paidTotalOver25, paidTotalOver25Native } from "./jour7.js";

describe("jour 7", () => {
  it("total des commandes payées > 25 = 110", () => {
    expect(paidTotalOver25(orders)).toBe(110);
  });

  it("clients concernés sans doublon", () => {
    expect(customersOver25(orders)).toEqual(["Ada", "Grace"]);
  });

  it("la version native donne le même résultat", () => {
    expect(paidTotalOver25Native(orders)).toBe(paidTotalOver25(orders));
  });

  it("utilise bien pipe de Rambda", () => {
    const code = readFileSync(new URL("./jour7.ts", import.meta.url), "utf8");
    expect(code).toMatch(/\bpipe\(/);
  });
});
