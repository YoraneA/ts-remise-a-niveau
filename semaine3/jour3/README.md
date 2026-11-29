# Jour 3 : `useMemo`, `useCallback`, `useRef`, `memo`

## Énoncé
Affiche 1 000 lignes (`rows.ts` fourni) : un composant `Row` (props `id`, `label`, `selected`, `onSelect`) rendu par `List`, qui garde l'id sélectionné dans un état. Un clic sur une ligne la sélectionne. `Row` appelle `countRender(id)` (fourni dans `renderCounter.ts`) dans son corps.

Clique sur une ligne en observant le Profiler de React Developer Tools, dans trois versions :
1. sans `memo` ;
2. `Row` en `memo` et `onSelect` stabilisé avec `useCallback` ;
3. avec `memo` mais une fonction en ligne `onSelect={(id) => setSelected(id)}`.

**Termine sur la version (2)** : c'est elle que le test vérifie.

## Critère de réussite
- En (2), seule la ligne dont la sélection change se re-rend ; en (1) et (3), les 1 000 lignes se re-rendent.
- Tu sais expliquer pourquoi (3) annule l'effet de `memo` (en bas de `List.tsx`).

## Vérification
`pnpm dev` puis `?jour=3` avec le Profiler. `pnpm test jour3` compte les rendus de chaque `Row` après un clic.
