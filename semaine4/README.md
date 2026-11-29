# Semaine 4 : feature flags, S3, pnpm et mini-application

Monorepo pnpm **indépendant** des semaines 1 à 3 (il a son propre `pnpm-workspace.yaml` et son propre lockfile) : lance toutes les commandes pnpm depuis `semaine4/`.

```
semaine4/
├── apps/api          API Nest (flags, uploads S3, tâches) — Jest + supertest
├── apps/web          React 18.3 + Vite + TanStack Query — Vitest + Testing Library
├── packages/shared   schémas Zod partagés (@remise/shared)
├── jour1/ … jour7/   énoncés (README) ; le jour 1 contient aussi son code et ses tests
└── docker-compose.yml  MinIO (émulateur S3) pour le jour 3
```

## Installation

```bash
cd semaine4
pnpm install
```

## Commandes

| Commande | Effet |
|---|---|
| `pnpm test` | tests du jour 1 |
| `pnpm --filter api test` | tests de l'API (Jest) |
| `pnpm --filter web test` | tests du front (Vitest) |
| `pnpm --filter @remise/shared test` | tests des schémas partagés |
| `pnpm dev:api` | API sur http://localhost:3000 |
| `pnpm dev:web` | front sur http://localhost:5173 (`/api` est redirigé vers l'API) |
| `pnpm s3:up` / `pnpm s3:down` | démarre / arrête MinIO (Docker doit tourner) |

Au départ, les tests échouent : c'est normal, c'est à toi de remplir les `TODO`. Les fichiers de chaque jour sont indiqués dans son README.
