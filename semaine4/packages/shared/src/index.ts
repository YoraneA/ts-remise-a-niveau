// Point d'entrée du paquet partagé @remise/shared.
// Le paquet expose directement ses sources TypeScript : l'API (ts-node, Jest) et le front (Vite) les compilent eux-mêmes.

// TODO (jour 4) : CreateProductSchema (Zod) et son type CreateProduct = z.infer<...>

export * from "./tasks";
