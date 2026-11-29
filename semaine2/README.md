# Semaine 2 : NestJS, Zod et TypeORM

Application Nest de démonstration : chaque jour a son propre `AppModule` et son `main.ts`. TypeORM utilise SQLite en mémoire (`better-sqlite3`), avec `synchronize: true` réservé aux exercices. Les tests utilisent Jest et supertest.

## Commandes (depuis `semaine2/`)

| Commande | Effet |
|---|---|
| `pnpm start jour1/main.ts` | démarre l'API du jour 1 sur http://localhost:3000 |
| `pnpm dev jour1/main.ts` | idem, redémarre à chaque modification |
| `pnpm test` | tous les tests |
| `pnpm test jour3` | seulement les tests du jour 3 |
| `pnpm typecheck` | vérification des types |

Les fichiers sont exécutés par `ts-node` en mode « transpile-only » (avec les métadonnées de décorateurs dont Nest a besoin) : une erreur de type n'empêche pas de lancer, d'où l'intérêt de `pnpm typecheck`.

Au départ, les tests échouent : c'est normal, c'est à toi de remplir les `TODO`.
