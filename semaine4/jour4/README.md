# Jour 4 : pnpm et monorepo

Le squelette du dépôt existe déjà (`apps/api`, `apps/web`, `packages/shared`, `pnpm-workspace.yaml`) : l'exercice porte sur le partage de code et le comportement de pnpm.

## Énoncé
1. Dans `packages/shared/src/index.ts`, écris un schéma Zod `CreateProductSchema` (par exemple `name`, `price`) et exporte son type.
2. Importe-le dans `api` et dans `web` avec `workspace:*` :
   ```bash
   pnpm --filter api add "@remise/shared@workspace:*"
   pnpm --filter web add "@remise/shared@workspace:*"
   ```
   puis utilise le schéma et son type dans chaque application (par exemple, un objet typé `CreateProduct` dans un fichier de chacune).
3. Modifie le schéma (ajoute un champ obligatoire) et observe les erreurs de types dans les deux applications (`pnpm -r typecheck`).
4. Lance ensuite `pnpm --filter api build`.

## Critère de réussite
- Le changement dans `shared` provoque des erreurs de compilation dans `api` et dans `web`.
- `pnpm install --frozen-lockfile` réussit sur un clone propre (par exemple : commit, `git clone` du dépôt dans un dossier temporaire, puis `cd semaine4 && pnpm install --frozen-lockfile`).
- L'ajout d'une dépendance à `api` ne modifie que `apps/api/package.json` et le lockfile (vérifie avec `git status` après `pnpm --filter api add <paquet>`).

## Bon à savoir
`@remise/shared` expose directement ses sources TypeScript (`"main": "./src/index.ts"`) : Vite, ts-node et Jest les compilent au vol, sans étape de build du paquet.
