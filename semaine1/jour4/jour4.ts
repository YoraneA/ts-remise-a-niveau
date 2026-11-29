// Jour 4 : unions discriminées

// TODO : union discriminée par `status` : pending | paid (paidAt: Date) | failed (reason: string)
// puis, à l'étape 3 : refunded (refundedAt: Date)
export type Payment =
  { status: "pending" }
  | { status: "paid", paidAt: Date }
  | { status: "refunded", refundedAt: Date }
  | { status: "failed", reason: string };

export function assertNever(x: never): never {
  // TODO : lever une erreur
  throw new Error("TODO");
}

export function describe(payment: Payment): string {
  // TODO : switch (payment.status) { ... default: return assertNever(payment); }
  switch (payment.status) {
    case "pending":
      return "En attente de payment";
    case "failed":
      return "carte refusée";
    case "paid":
      return "Payé";
    case "refunded":
      return "remboursée";
    default:
      return assertNever(payment)
  }
}
