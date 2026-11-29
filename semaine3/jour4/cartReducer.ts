import type { Product } from "./products";

export type CartLine = { product: Product; qty: number };
export type CartState = { lines: CartLine[] };

// TODO : ajouter ensuite { type: "clear" } et { type: "increment"; productId: number }
export type CartAction = { type: "add"; product: Product } | { type: "remove"; productId: number };

export const initialCart: CartState = { lines: [] };

export function assertNever(x: never): never {
  throw new Error(`Action inattendue : ${JSON.stringify(x)}`);
}

/**
 * add       : ajoute le produit (qty 1) ou incrémente sa ligne s'il est déjà présent
 * remove    : retire la ligne du produit
 * clear     : vide le panier
 * increment : +1 sur la ligne du produit
 * Toujours renvoyer un NOUVEL état.
 */
export function cartReducer(state: CartState, action: CartAction): CartState {
  // TODO : switch (action.type) { ... default: return assertNever(action); }
  return state;
}

export function cartTotal(state: CartState): number {
  // TODO
  return 0;
}

export function cartCount(state: CartState): number {
  // TODO
  return 0;
}
