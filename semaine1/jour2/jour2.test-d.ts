import { expectTypeOf, test } from "vitest";
import { isRole, readAge, type Role } from "./jour2.js";

test("signatures", () => {
  expectTypeOf(readAge).parameter(0).toEqualTypeOf<unknown>();
  expectTypeOf(readAge).returns.toEqualTypeOf<number>();
  expectTypeOf<Role>().toEqualTypeOf<"admin" | "editor" | "viewer">();
});

test("isRole affine le type", () => {
  const x: unknown = "admin";
  if (isRole(x)) {
    expectTypeOf(x).toEqualTypeOf<Role>();
  }
});
