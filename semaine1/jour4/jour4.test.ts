import { describe as group, expect, it } from "vitest";
import { assertNever, describe, type Payment } from "./jour4.js";

group("jour 4", () => {
  const payments = [
    { status: "pending" },
    { status: "paid", paidAt: new Date("2025-01-31") },
    { status: "failed", reason: "carte refusée" },
    { status: "refunded", refundedAt: new Date("2025-02-03") },
  ] as Payment[];

  it("describe renvoie un texte non vide pour chaque état", () => {
    for (const p of payments) {
      const text = describe(p);
      expect(typeof text).toBe("string");
      expect(text.length).toBeGreaterThan(0);
    }
  });

  it("describe mentionne la raison d'un échec", () => {
    expect(describe({ status: "failed", reason: "carte refusée" } as Payment)).toContain("carte refusée");
  });

  it("assertNever lève une erreur si on l'appelle malgré tout", () => {
    expect(() => assertNever("inattendu" as never)).toThrow();
  });
});
