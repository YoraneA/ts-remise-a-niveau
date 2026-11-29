import type { ReactNode } from "react";
import type { CartAction, CartState } from "./cartReducer";

export type CartContextValue = { state: CartState; dispatch: (action: CartAction) => void };

// TODO : createContext, CartProvider (useReducer), useCart qui lève une erreur hors provider
export function CartProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function useCart(): CartContextValue {
  throw new Error("TODO");
}
