import { expectTypeOf, test } from "vitest";
import type { Payment } from "./jour4.js";

test("Payment est une union discriminée par status", () => {
  expectTypeOf<Payment["status"]>().toEqualTypeOf<"pending" | "paid" | "failed" | "refunded">();
  expectTypeOf<Extract<Payment, { status: "paid" }>["paidAt"]>().toEqualTypeOf<Date>();
  expectTypeOf<Extract<Payment, { status: "failed" }>["reason"]>().toEqualTypeOf<string>();
  expectTypeOf<Extract<Payment, { status: "refunded" }>["refundedAt"]>().toEqualTypeOf<Date>();
});

test("un paiement `paid` sans paidAt ne compile pas", () => {
  // @ts-expect-error : paidAt manquant
  const p: Payment = { status: "paid" };
  void p;
});
