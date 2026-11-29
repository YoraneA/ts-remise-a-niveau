import { bigList } from "./bigList";

// TODO : état query, deferredQuery = useDeferredValue(query), liste filtrée avec deferredQuery
export function DeferredSearch() {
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
