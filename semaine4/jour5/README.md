# Jours 5 à 7 : mini-application de tâches, de bout en bout

Liste de tâches (titre, statut `todo` / `doing` / `done`, date d'échéance facultative), livrée derrière un feature flag `tasks_v2` (déjà déclaré, éteint, dans `apps/api/src/flags/flags.config.ts`). Les schémas vivent dans `packages/shared` (jour 4 terminé).

# Jour 5 : la couche données

## Énoncé
1. Écris les schémas partagés dans `packages/shared/src/tasks.ts` : `TaskStatus`, `CreateTaskSchema` (`title` trim de 1 à 120 caractères, `dueDate` coercée en date, optionnelle) et `UpdateTaskSchema` (avec `status`).
2. Écris l'entité `Task` (`apps/api/src/tasks/task.entity.ts`) : `id`, `title`, `status` (par défaut `todo`), `dueDate` nullable, `createdAt`.
3. Écris la migration qui crée la table, avec `up` et `down` (`apps/api/src/tasks/migrations/1735689600000-CreateTasks.ts`).
4. Exécute la migration, annule-la, rejoue-la :
   ```bash
   pnpm --filter api migration:run
   pnpm --filter api migration:show
   pnpm --filter api migration:revert
   pnpm --filter api migration:run
   ```
   (base SQLite : `apps/api/data/app.sqlite`, configuration dans `apps/api/src/data-source.ts`).
5. Ajoute une contrainte : `dueDate` ne peut pas être dans le passé à la création (`refine` dans `CreateTaskSchema`).
6. Branche TypeORM et `TasksModule` dans `apps/api/src/app.module.ts` (`TypeOrmModule.forRoot(dataSourceOptions)`).

## Critère de réussite
- Le cycle migration, annulation, rejeu fonctionne.
- `CreateTaskSchema.safeParse({ title: "  " })` échoue.
- Une date passée est refusée avec un message lisible.

## Vérification
`pnpm --filter @remise/shared test` (fourni) pour les schémas ; le cycle de migration se vérifie dans la console (SQL affiché).
