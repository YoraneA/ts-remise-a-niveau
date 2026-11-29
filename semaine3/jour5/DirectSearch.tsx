import { bigList } from "./bigList";

// TODO : état query, liste filtrée avec query directement (un <li> par élément)
export function DirectSearch() {
  void bigList;
  return (
    <div>
      <label>
        Recherche <input />
      </label>
      <ul />
    </div>
  );
}
