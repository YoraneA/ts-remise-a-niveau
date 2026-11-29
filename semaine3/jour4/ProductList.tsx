import { products } from "./products";

// TODO : un <li> par produit (nom, prix) avec un bouton « Ajouter » qui dispatch add
export function ProductList() {
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>{p.name}</li>
      ))}
    </ul>
  );
}
