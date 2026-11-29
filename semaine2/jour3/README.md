# Jour 3 : Zod, schémas et types dérivés

## Énoncé
Écris dans `schemas.ts`, sans copier le cours :
- `CreateUserSchema` : `email` (trim, lowercase, email), `age` (entier ≥ 18), `role` (enum `admin` | `editor` | `viewer`) ;
- `PasswordForm` : `password` (min 8) et `confirm`, avec un `refine` qui vérifie l'égalité et place l'erreur sur `confirm` ;
- `Payment` : `z.discriminatedUnion("status", ...)` avec `pending`, `paid` (avec `paidAt: z.coerce.date()`), `failed` (avec `reason`).

Teste `CreateUserSchema` avec 3 entrées invalides différentes et affiche les messages (`pnpm start jour3/jour3.ts`). Teste `Payment` avec `{ status: "paid", paidAt: "2025-01-31" }` et vérifie que `paidAt` est converti en `Date`.

La version installée est Zod 4 : la documentation est sur https://zod.dev.

## Critère de réussite
- Aucune interface écrite à la main pour ces types (`z.infer`).
- Chaque entrée invalide produit un message lisible.
- L'email `"  ADA@Mail.com "` valide devient `"ada@mail.com"`.

## Vérification
`pnpm test jour3`.
