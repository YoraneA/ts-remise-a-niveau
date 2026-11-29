# Jour 1 : types de base, `type` et `interface`, unions, mode strict

## Énoncé
Dans `jour1.ts`, définis :
- `Product` : `id`, `name`, `price`, `description` **optionnelle** ;
- `DiscountedProduct = Product & { discountPercent: number }`.

Écris `finalPrice(p: DiscountedProduct): number` (prix après remise) et `descriptionLength(p: Product): number` (convention pour les tests : `0` quand il n'y a pas de description).

Compile ensuite le fichier seul : `npx tsc --strict --noEmit jour1/jour1.ts`.

## Critère de réussite
- Appeler `finalPrice` avec un produit sans `discountPercent` provoque une erreur de compilation.
- Tu sais expliquer en 2 phrases pourquoi `p.description.length` est refusé en mode strict (écris-les en bas de `jour1.ts`).

## Vérification
- `pnpm test jour1` : `jour1.test.ts` (valeurs) et `jour1.test-d.ts` (erreur de compilation attendue, type de `description`).
- À faire toi-même : décommenter la ligne `p.description.length` dans `jour1.ts` et lire le message de `pnpm typecheck`.
