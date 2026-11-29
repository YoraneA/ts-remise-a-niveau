# Jour 2 : utiliser un flag dans Nest et dans React

## Énoncé
**API** (`apps/api/src/flags/`) :
1. Reprends `isEnabled` du jour 1 dans `FeatureFlagService` (la configuration est dans `flags.config.ts`).
2. Ajoute `GET /flags`, qui renvoie l'état des flags (`flags.controller.ts`).
3. Écris un guard `FeatureFlagGuard` et un décorateur `@RequireFlag(name)` (via `SetMetadata` et `Reflector`), et pose-les sur la route `GET /timeline` (`timeline.controller.ts`).
4. Écris un test unitaire du guard pour les deux états (`feature-flag.guard.spec.ts`).

Convention : l'identifiant utilisateur (pour le rollout de `nouvelle_timeline`) est lu dans l'en-tête HTTP `x-user-id`. Un flag éteint répond **404**, la route se comporte comme si elle n'existait pas.

**Front** (`apps/web/src/flags/`) :
5. Écris un provider React qui charge `/api/flags` (`FlagsProvider.tsx`) et un hook `useFeatureFlag` (`useFeatureFlag.ts`). `App.tsx` affiche déjà l'ancien ou le nouvel écran selon le flag.

## Critère de réussite
- Flag éteint : `GET /timeline` répond 404 et l'interface affiche l'ancien écran.
- Flag allumé : la route répond 200 et le nouvel écran s'affiche.
- Les deux tests du guard passent.

## Lancer et vérifier
- `pnpm --filter api test flags` : ton test du guard et `flags.e2e-spec.ts` (fourni : `/flags`, et `/timeline` en 200 ou 404 selon l'utilisateur).
- `curl -i -H "x-user-id: user-0" localhost:3000/timeline` (après `pnpm dev:api`). Cherche un identifiant de chaque côté du rollout.
- `pnpm dev:api` et `pnpm dev:web`, puis http://localhost:5173 : change l'identifiant utilisateur (ou `flags.config.ts`) pour voir les deux écrans.
