import { names } from "./names";

// TODO (bonne version) : query dans un useState, liste filtrée CALCULÉE pendant le rendu.
// console.log("render GoodFilteredList")
export function GoodFilteredList() {
  void names;
  return (
    <div>
      <label>
        Recherche <input />
      </label>
      <ul>{/* TODO : un <li> par nom filtré */}</ul>
    </div>
  );
}
