# Jour 5 : ce que React 18 change

## Énoncé
1. `bigList.ts` génère 20 000 chaînes. Affiche-les dans une liste filtrée par un champ de recherche (libellé « Recherche »), dans deux versions :
   - `DirectSearch` : filtre avec `query` directement ;
   - `DeferredSearch` : filtre avec `useDeferredValue(query)` (la liste filtrée gagne à être un composant `memo` séparé).
2. Tape vite dans le champ, dans chaque version (`pnpm dev`, `?jour=5`).
3. Écris `MountLogger` : un `useEffect` qui logge « monté » et, dans son cleanup, « nettoyé ». Lis la console en mode strict.

## Critère de réussite
- Dans la version avec `useDeferredValue`, le champ de saisie reste fluide pendant que la liste se met à jour.
- Tu sais expliquer en 2 phrases pourquoi « monté » apparaît deux fois en développement (en bas de `MountLogger.tsx`).

## Vérification
`pnpm test jour5` vérifie que les deux versions filtrent correctement et l'ordre des logs en `StrictMode`. La fluidité se constate à la main (le ralentissement est plus net avec l'option « CPU 4x slowdown » de l'onglet Performance du navigateur).
