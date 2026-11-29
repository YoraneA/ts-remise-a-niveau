# Jour 7 : lire une timeline `dnd-timeline`

## Énoncé
`dnd-timeline` est installé (version 3). À partir de sa documentation (https://samuel-arbibe.gitbook.io/dnd-timeline/ et ses exemples sur GitHub), construis une timeline avec 2 lignes et 3 items (`data.ts` fourni).
- Garde les items dans un `useState` (`Timeline.tsx`).
- À chaque fin de déplacement (`onDragEnd`) ou de redimensionnement (`onResizeEnd`), mets l'état à jour **de façon immuable** avec `moveItem` (`moveItem.ts`, à écrire) et affiche dans la console l'id de l'item, son nouveau début et sa nouvelle fin.

Pistes de lecture : `TimelineContext`, `useTimelineContext`, `useRow`, `useItem`, et dans l'événement de fin de drag, `event.over?.id` (la ligne visée) et `event.active.data.current.getSpanFromDragEvent`.

## Critère de réussite
- Quand un item est déplacé vers l'autre ligne, la console affiche des valeurs cohérentes et l'item reste à sa nouvelle place après un autre rendu.
- Tu dessines en 6 lignes le flux : glisser, gestionnaire, `setItems`, nouveau rendu (en bas de `Timeline.tsx`).

## Vérification
`pnpm test jour7` vérifie `moveItem` (immutabilité, valeurs). Le glisser-déposer se vérifie à la main : `pnpm dev`, `?jour=7`.
