# Jour 1 : composants, props, état et re-rendus

## Énoncé
1. Écris un composant `Counter` (prop `label`, état `count`, `console.log("render", label)` dans le corps). Il affiche un bouton dont le texte est `{label} : {count}` et qui incrémente au clic.
2. Affiche-le deux fois dans `App` (items `A` et `B`, déjà fournis), avec un bouton « Inverser » qui inverse l'ordre de la liste.
3. Clique 3 fois sur le compteur A, puis sur Inverser : le compteur à 3 doit suivre A.
4. Remplace ensuite `key={item.id}` par `key={index}` et recommence.

**Avant chaque clic, note combien de lignes `render` tu prévois dans la console.** Attention : l'appli tourne en `StrictMode`, qui double les rendus en développement ; pour compter sans ce doublement, retire temporairement `<StrictMode>` de `src/main.tsx`.

## Critère de réussite
- Les lignes `render` sont correctement prédites.
- La différence entre les deux types de clés est observée.
- Tu sais expliquer en 2 phrases pourquoi l'index pose problème (en bas de `App.tsx`).

## Lancer
`pnpm dev` puis http://localhost:5173/?jour=1. Vérification : `pnpm test jour1` (avec `key={item.id}` : remets-la après l'expérience de l'étape 4).
