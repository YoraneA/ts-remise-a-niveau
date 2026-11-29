// Jour 5 : programmation fonctionnelle, les bases
import { runIfMain } from "../run-if-main.js";

export type Item = { name: string; price: number; qty: number; taxable: boolean };

export const items: Item[] = [
  { name: "stylo", price: 2, qty: 3, taxable: true },
  { name: "cahier", price: 5, qty: 2, taxable: false },
  { name: "règle", price: 1, qty: 4, taxable: true },
];

/*
Version impérative à réécrire (elle MODIFIE items) :

let total = 0;
for (let i = 0; i < items.length; i++) {
  if (items[i].taxable) {
    items[i].price = items[i].price * 1.2; // TVA 20 %
  }
  total += items[i].price * items[i].qty;
}
*/

export function computeTotal(list: readonly Item[]): number {
  // TODO : filter / map / reduce, aucune mutation, arrondi à 2 décimales
  return list
    .map(item => calculatedTaxablePrice(item) * item.qty)
    .reduce(
      (acc, price) => acc + price,
      0
  );
}

function calculatedTaxablePrice(item: Item): number {
  return item.taxable ? item.price * 1.2 : item.price;
}

runIfMain(import.meta.url, () => {
  console.log("total =", computeTotal(items));
  console.log("prix du stylo =", items[0]?.price);
});
