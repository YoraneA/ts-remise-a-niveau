# Jour 4 : unions discriminées

## Énoncé
1. Modélise un paiement avec trois états : `pending`, `paid` (avec `paidAt: Date`) et `failed` (avec `reason: string`). Le discriminant s'appelle `status`.
2. Écris `describe(payment)` avec un `switch` et une fonction `assertNever(x: never): never`.
3. Ajoute ensuite un quatrième état `refunded` (avec `refundedAt: Date`) **sans** modifier `describe`, observe l'erreur (`pnpm typecheck`), puis corrige.

## Critère de réussite
Le compilateur signale l'oubli du cas `refunded` dans `describe` avant que tu ne le traites.

## Vérification
- `pnpm test jour4` vérifie la forme du type (les 4 états, dont `refunded`) et le comportement de `describe` / `assertNever`.
- L'étape 3 se vérifie à l'œil : après l'ajout de `refunded`, `pnpm typecheck` doit signaler une erreur dans `describe`.
