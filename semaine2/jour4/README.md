# Jour 4 : Zod dans Nest

## Énoncé
Ajoute `POST /products` avec un schéma `{ name: string (trim, min 2), price: number > 0 }` et un `ZodValidationPipe` générique (il reçoit un schéma Zod dans son constructeur). Teste avec `curl` : un corps valide, un corps avec `price: -5`, un corps sans `name`.

```bash
curl -i -X POST localhost:3000/products -H "Content-Type: application/json" -d '{"name":"  Stylo  ","price":2}'
curl -i -X POST localhost:3000/products -H "Content-Type: application/json" -d '{"name":"Stylo","price":-5}'
curl -i -X POST localhost:3000/products -H "Content-Type: application/json" -d '{"price":2}'
```

Format d'erreur suggéré (400) : `{ "message": "Validation failed", "errors": [{ "path": "price", "message": "..." }] }`.

## Critère de réussite
- Le corps valide répond 201 avec le nom déjà nettoyé (espaces retirés).
- Les deux autres répondent 400 avec une liste d'erreurs indiquant le champ concerné.

## Lancer
`pnpm dev jour4/main.ts`. Vérification : `pnpm test jour4`.

Cette API (`GET /products` et `POST /products`) sert aussi au jour 6 de la semaine 3 (React), et le pipe est réutilisé au jour 7.
