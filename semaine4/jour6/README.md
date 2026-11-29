# Jour 6 : l'API et ses tests

## Énoncé
1. Implémente dans `apps/api/src/tasks/` : `GET /tasks`, `POST /tasks` (corps validé par `ZodValidationPipe` + `CreateTaskSchema`) et `PATCH /tasks/:id` (changement de statut, `UpdateTaskSchema`), toutes protégées par `@RequireFlag("tasks_v2")`.
2. Écris 4 tests unitaires du service (`tasks.service.spec.ts`) : création, liste, changement de statut, tâche introuvable.
3. Écris 4 tests e2e (`tasks.e2e-spec.ts`) : flag éteint (404), flag allumé avec corps valide (201), titre vide (400), statut inconnu sur `PATCH` (400).

## Critère de réussite
- Les 8 tests passent.
- Chacun des 3 cas d'erreur est couvert par un test qui échoue si on retire la validation ou le guard correspondant : retire-les un par un et vérifie.

## Lancer
`pnpm --filter api test tasks`. Au départ, les 8 tests sont marqués `todo`.
