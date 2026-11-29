// Jour 6 : Lodash
import _ from "lodash";
import { runIfMain } from "../run-if-main.js";

export const users = [
  { id: 1, role: "admin", email: "a@x.com" },
  { id: 2, role: "viewer", email: "b@x.com" },
  { id: 3, role: "viewer", email: "b@x.com" },
];

// (1) Nombre d'utilisateurs par rôle, avec Lodash
export function countByRole(list: typeof users): Record<string, number> {
  // TODO
  return _.countBy(list, "role");
}

// (2) groupBy générique avec reduce, SANS Lodash
export function groupBy<T, K extends PropertyKey>(list: readonly T[], keyOf: (item: T) => K): Record<K, T[]> {
  // TODO
  return list.reduce(
    (acc, item) => {
      let key = keyOf(item);
      acc[key] ??= [];
      acc[key].push(item);

      return acc;
    },
    {} as Record<K, T[]>
  )
}

// (3) Renvoie une fonction search(query) débouncée à 300 ms qui appelle log(query)
export function createSearch(log: (query: string) => void): (query: string) => void {
  // TODO
  return _.debounce(log, 300);
}

runIfMain(import.meta.url, async () => {
  console.log(countByRole(users));
  console.log(_.isEqual(groupBy(users, (u) => u.role), _.groupBy(users, "role")));

  const search = createSearch((q) => console.log("recherche :", q));
  // TODO : 5 appels de suite, puis un 6e après 500 ms
  void search;
});
