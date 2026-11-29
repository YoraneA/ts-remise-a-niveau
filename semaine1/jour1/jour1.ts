// Jour 1 : types de base, `type` et `interface`, unions, mode strict

// TODO : id, name, price, description (optionnelle)
export type Product = {
    id: number;
    name: string;
    price: number;
    description?: string;
};

// TODO : Product & { discountPercent: number }
export type DiscountedProduct = Product & { discountPercent: number};

export function finalPrice(p: DiscountedProduct): number {
  // TODO : prix après application de discountPercent
    return p.price * (1 - p.discountPercent / 100);
}

export function descriptionLength(p: Product): number {
  // TODO : longueur de la description, 0 si absente
  // Essaie d'abord `return p.description.length;` et lis l'erreur.
    return p.description?.length ?? 0;
}
