# Jour 7 : l'écran, puis la relecture

## Énoncé
1. Construis l'écran dans `apps/web/src/tasks/TasksScreen.tsx` :
   - liste (TanStack Query, sur `GET /api/tasks`) avec les états chargement (« Chargement... »), erreur (« Erreur … ») et vide (« Aucune tâche ») ;
   - formulaire de création (champ « Titre », champ « Échéance » facultatif, bouton « Créer »), validé avec `CreateTaskSchema` importé de `@remise/shared` ;
   - bouton de changement de statut (`useMutation` + invalidation).
2. Affiche l'ancien écran quand le flag est éteint (déjà câblé dans `App.tsx` via `useFeatureFlag("tasks_v2")`).
3. Relis ensuite le diff complet avec cette grille et réponds par écrit dans `jour7/relecture.md` :
   1. aucun `any` ;
   2. chaque entrée externe est validée ;
   3. la fonctionnalité est inaccessible flag éteint, côté API **et** côté interface ;
   4. les états chargement, erreur et vide sont gérés ;
   5. aucune mutation de données en place ;
   6. les tests couvrent les deux états du flag.

## Critère de réussite
- Flag allumé : tu crées une tâche, tu la termines, et la liste se met à jour sans recharger.
- Flag éteint : l'ancien écran s'affiche et `GET /tasks` répond 404.
- Les 6 points de la grille sont validés par écrit.

## Vérification
- `pnpm --filter web test` (fourni : chargement, vide, erreur, titre vide refusé avant envoi, création qui met la liste à jour).
- Le reste à la main : `pnpm dev:api`, `pnpm dev:web`, en basculant `tasks_v2` dans `flags.config.ts`.
