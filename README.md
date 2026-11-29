# Remise à niveau React / NestJS (4 semaines)

Énoncés complets : [exercices-plan-react-nestjs.md](exercices-plan-react-nestjs.md). Chaque dossier `semaineN/jourM/` contient un `README.md` (énoncé, critère de réussite, comment vérifier), des fichiers de départ avec des `TODO`, et des tests quand c'est possible.

| Dossier | Contenu | Tests |
|---|---|---|
| [semaine1](semaine1/README.md) | TypeScript strict, `tsx`, Lodash, Rambda | Vitest (+ tests de types) |
| [semaine2](semaine2/README.md) | NestJS, TypeORM + SQLite en mémoire (`better-sqlite3`), Zod | Jest + supertest |
| [semaine3](semaine3/README.md) | React 18.3 + Vite, TanStack Query, `dnd-timeline` | Vitest + Testing Library |
| [semaine4](semaine4/README.md) | monorepo `apps/api` + `apps/web` + `packages/shared`, MinIO (S3) | Jest / Vitest |

## Installation

Prérequis : Node 22, pnpm (activé via corepack : `corepack enable pnpm`), Docker Desktop pour le jour 3 de la semaine 4.

```bash
pnpm install                 # semaines 1 à 3 (monorepo racine)
cd semaine4 && pnpm install  # semaine 4 (monorepo indépendant)
```

## Méthode

1. Lis le `README.md` du jour.
2. Remplis les `TODO` sans regarder de solution.
3. Lance les tests du jour (par exemple `cd semaine1 && pnpm test jour3`) : ils échouent au départ et passent quand le critère de réussite est atteint.
4. Les critères qui ne se testent pas automatiquement (explications écrites, observations dans la console ou le Profiler) sont signalés dans chaque README.

Versions : TypeScript 5.9, NestJS 11, TypeORM 0.3, Zod 4, React 18.3, TanStack Query 5, Vite 7, Vitest 3, Jest 29.

`_ancien-squelette-npm/` contient le premier projet TypeScript créé avant ce plan ; il est ignoré par git et tu peux le supprimer.
