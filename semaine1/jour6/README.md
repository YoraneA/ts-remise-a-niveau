# Jour 6 : Lodash

## Énoncé
Avec le tableau `users` (dans `jour6.ts`) :
1. obtiens le nombre d'utilisateurs par rôle avec Lodash (`countByRole`) ;
2. réécris `groupBy` toi-même en TypeScript générique avec `reduce`, sans Lodash ;
3. crée une fonction `search` débouncée à 300 ms (`createSearch`), appelle-la 5 fois de suite puis une 6ᵉ fois après 500 ms (`pnpm start jour6/jour6.ts`).

## Critère de réussite
- Ton `groupBy` donne le même résultat que celui de Lodash sur `users` (vérifié avec `isEqual`).
- La console affiche 2 lignes pour les 6 appels de `search`.

## Vérification
`pnpm test jour6` : comptage par rôle, `isEqual(groupBy maison, _.groupBy)`, et 2 exécutions pour 6 appels (avec de faux timers).
