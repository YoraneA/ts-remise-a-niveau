import { describe, expect, it } from "vitest";
import { bucket, isEnabled } from "./flags.js";

const ids = Array.from({ length: 1000 }, (_, i) => `user-${i}`);

describe("jour 1 : bucket", () => {
  it("renvoie un entier entre 0 et 99", () => {
    for (const id of ids) {
      const b = bucket(id);
      expect(Number.isInteger(b)).toBe(true);
      expect(b).toBeGreaterThanOrEqual(0);
      expect(b).toBeLessThan(100);
    }
  });

  it("suit la formule du cours", () => {
    // "ab" : h = 97, puis h = 97 * 31 + 98 = 3105 -> 3105 % 100 = 5
    expect(bucket("ab")).toBe(5);
  });
});

describe("jour 1 : isEnabled", () => {
  it("export_pdf est éteint", () => {
    expect(isEnabled("export_pdf", "user-1")).toBe(false);
  });

  it("un flag inconnu renvoie false", () => {
    expect(isEnabled("flag_qui_n_existe_pas", "user-1")).toBe(false);
  });

  it("nouvelle_timeline sans userId renvoie un booléen (à toi de choisir lequel)", () => {
    expect(typeof isEnabled("nouvelle_timeline")).toBe("boolean");
  });

  it("un même identifiant donne toujours le même résultat", () => {
    for (const id of ids.slice(0, 100)) {
      expect(isEnabled("nouvelle_timeline", id)).toBe(isEnabled("nouvelle_timeline", id));
    }
  });

  it("environ 50 % des 1 000 identifiants sont activés", () => {
    const enabled = ids.filter((id) => isEnabled("nouvelle_timeline", id)).length;
    expect(enabled).toBeGreaterThan(450);
    expect(enabled).toBeLessThan(550);
  });
});
