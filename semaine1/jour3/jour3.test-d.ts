import { expectTypeOf, test } from "vitest";
import { applyUpdate, indexBy, users, type User } from "./jour3.js";

test("indexBy(users, 'email') renvoie Map<string, User>", () => {
  expectTypeOf(indexBy(users, "email")).toEqualTypeOf<Map<string, User>>();
  expectTypeOf(indexBy(users, "id")).toEqualTypeOf<Map<number, User>>();
});

test("indexBy(users, 'age') ne compile pas", () => {
  // @ts-expect-error : "age" n'est pas une clé de User
  indexBy(users, "age");
});

test("applyUpdate refuse de modifier l'id", () => {
  const u: User = { id: 1, name: "Ada", email: "a@x.com" };
  // @ts-expect-error : id est exclu de UserUpdate
  applyUpdate(u, { id: 2 });
});
