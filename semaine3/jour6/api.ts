// Fourni : appels à l'API Nest de la semaine 2 (jour 4), via le proxy Vite /api.
export type Product = { id: number; name: string; price: number };
export type NewProduct = { name: string; price: number };

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch("/api/products");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<Product[]>;
}

export async function createProduct(input: NewProduct): Promise<Product> {
  const res = await fetch("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<Product>;
}

export const productsQueryKey = ["products"] as const;
