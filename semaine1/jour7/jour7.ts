// Jour 7 : Rambda
import * as R from "rambda";
import { runIfMain } from "../run-if-main.js";

export type Order = { id: number; customer: string; status: "paid" | "pending"; amount: number };

export const orders: Order[] = [
  { id: 1, customer: "Ada", status: "paid", amount: 30 },
  { id: 2, customer: "Linus", status: "pending", amount: 50 },
  { id: 3, customer: "Ada", status: "paid", amount: 20 },
  { id: 4, customer: "Grace", status: "paid", amount: 80 },
];

export const paidOver25 = (list: Order[]): Order[] =>
{
  return R.pipe(
    list,
    R.filter(order => order.amount > 25 && order.status === "paid"),
  );
}

// (1) avec R.pipe
export function paidTotalOver25(list: Order[]): number {
  // TODO
  return R.pipe(
    paidOver25(list),
    R.map(order => order.amount),
    R.sum
  );
}

// (2) avec R.pipe
export function customersOver25(list: Order[]): string[] {
  // TODO
  return R.pipe(
    paidOver25(list),
    R.uniqBy(order => order.customer),
    R.map(order => order.customer)
  );
}

// (3) = (1) en JavaScript natif
export function paidTotalOver25Native(list: Order[]): number {
  return list
    .filter(order => order.amount > 25 && order.status === "paid")
    .map(order => order.amount)
    .reduce((sum, amount) => sum + amount, 0);
}

runIfMain(import.meta.url, () => {
  console.log(paidTotalOver25(orders), customersOver25(orders), paidTotalOver25Native(orders));
});

void R;
