import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { containsAny } from "../no-any.js";
import { isRole, readAge } from "./jour2.js";

describe("jour 2", () => {
  it("readAge renvoie l'âge d'un objet { age: number }", () => {
    expect(readAge({ age: 30 })).toBe(30);
  });

  it("readAge lève une Error dans les autres cas", () => {
    expect(() => readAge({ age: "30" })).toThrow(Error);
    expect(() => readAge(null)).toThrow(Error);
    expect(() => readAge(undefined)).toThrow(Error);
    expect(() => readAge(42)).toThrow(Error);
  });

  it("isRole reconnaît les rôles de ROLES", () => {
    expect(isRole("admin")).toBe(true);
    expect(isRole("viewer")).toBe(true);
    expect(isRole("root")).toBe(false);
    expect(isRole(null)).toBe(false);
  });

  it("aucun `any` dans jour2.ts", () => {
    expect(containsAny(fileURLToPath(new URL("./jour2.ts", import.meta.url)))).toBe(false);
  });
});
