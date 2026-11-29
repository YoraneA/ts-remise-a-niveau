import { describe, expect, it } from "vitest";
import { applyUpdate, indexBy, users, type User } from "./jour3.js";

describe("jour 3", () => {
  it("indexBy indexe par email", () => {
    const byEmail = indexBy(users, "email");
    expect(byEmail.size).toBe(users.length);
    expect(byEmail.get("grace@example.com")?.name).toBe("Grace");
  });

  it("indexBy indexe par id", () => {
    expect(indexBy(users, "id").get(2)?.name).toBe("Linus");
  });

  it("applyUpdate renvoie un nouvel objet sans toucher l'original", () => {
    const original: User = Object.freeze({ id: 1, name: "Ada", email: "ada@example.com" });
    const updated = applyUpdate(original, { name: "Ada Lovelace" });
    expect(updated).toEqual({ id: 1, name: "Ada Lovelace", email: "ada@example.com" });
    expect(updated).not.toBe(original);
    expect(original.name).toBe("Ada");
  });
});
