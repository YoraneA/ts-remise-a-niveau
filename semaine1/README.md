# Semaine 1 : TypeScript et programmation fonctionnelle

Projet TypeScript simple (`tsconfig` en mode `strict`), exécuté avec `tsx`, testé avec Vitest.

## Commandes (depuis `semaine1/`)

| Commande | Effet |
|---|---|
| `pnpm start jour1/jour1.ts` | exécute un fichier |
| `pnpm test` | lance les tests en continu (Ctrl+C pour quitter) |
| `pnpm test jour3` | seulement les tests du jour 3 |
| `pnpm test --run` | lance les tests une seule fois |
| `pnpm typecheck` | vérifie les types de toute la semaine |

Deux sortes de tests :
- `jourN.test.ts` vérifie le **comportement** (valeurs renvoyées) ;
- `jourN.test-d.ts` vérifie les **types** : `expectTypeOf(...)` et `// @ts-expect-error` (la ligne suivante **doit** produire une erreur de compilation, sinon le test échoue).

Au départ, tous les tests échouent : c'est normal, c'est à toi de remplir les `TODO`.
