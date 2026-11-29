import type { Item, Span } from "./data";

/**
 * Renvoie un NOUVEAU tableau où l'item `id` a la ligne `rowId` et la plage `span`.
 * Les autres items sont conservés tels quels (même référence). Le tableau d'origine n'est pas modifié.
 */
export function moveItem(items: readonly Item[], id: string, rowId: string, span: Span): Item[] {
  // TODO
  throw new Error("TODO");
}
