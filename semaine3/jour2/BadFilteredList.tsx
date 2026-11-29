import { names } from "./names";

// TODO (mauvaise version, volontairement) : query dans un useState, filtered dans un useState,
// un useEffect qui recalcule filtered quand query change. console.log("render BadFilteredList")
export function BadFilteredList() {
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
