import { fetchProducts, productsQueryKey } from "./api";

// TODO : useQuery({ queryKey: productsQueryKey, queryFn: fetchProducts })
// états : « Chargement... », « Erreur : ... », liste <ul><li>nom (prix €)</li></ul>
export function Products() {
  void fetchProducts;
  void productsQueryKey;
  return <p>TODO</p>;
}
