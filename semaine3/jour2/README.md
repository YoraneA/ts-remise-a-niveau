# Jour 2 : `useEffect` et quand ne pas l'utiliser

## Énoncé
1. Avec un champ de recherche (libellé « Recherche ») et la liste de 20 noms de `names.ts` :
   - écris volontairement la **mauvaise** version, `BadFilteredList` (liste filtrée gardée dans un `useState`, mise à jour par un `useEffect`) ;
   - puis la **bonne**, `GoodFilteredList` (valeur dérivée calculée pendant le rendu) ;
   - chacune fait `console.log("render BadFilteredList")` / `console.log("render GoodFilteredList")` dans son corps et affiche les noms dans des `<li>`.
2. Écris une horloge `Clock` qui affiche `Secondes : N` avec un `setInterval` et son cleanup.
3. Retire le cleanup et observe le comportement en mode strict (`pnpm dev`, `?jour=2`).

## Critère de réussite
- Les deux versions de (1) affichent la même liste, mais la bonne produit un rendu de moins par frappe (vérifié avec un `console.log`).
- Sans cleanup, le compteur avance trop vite.

## Vérification
`pnpm test jour2` : même liste, un rendu de moins par frappe, et l'horloge en `StrictMode` affiche 3 après 3 secondes (6 sans cleanup).
