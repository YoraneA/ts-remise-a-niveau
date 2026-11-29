# Jour 1 : modules, providers et injection de dépendances

## Énoncé
1. Crée `ProductsModule` : un service avec une liste en mémoire (fournie dans `products/products.service.ts`) et un controller avec `GET /products` et `GET /products/:id`. Ce dernier lève `NotFoundException` si l'id est inconnu et utilise `ParseIntPipe` sur l'id.
2. Crée `OrdersModule`, dont le service injecte `ProductsService` (`OrdersService.total(productId, qty)` renvoie prix × quantité).
3. Retire volontairement `exports` de `ProductsModule`, lance l'appli et lis l'erreur de Nest, puis corrige.

## Critère de réussite
- `GET /products/1` répond 200, `GET /products/99` répond 404.
- Tu sais expliquer en 2 phrases pourquoi l'injection échoue sans `exports` (écris-les dans `products/products.module.ts`).

## Lancer
- `pnpm dev jour1/main.ts`, puis `curl -i localhost:3000/products/1` et `curl -i localhost:3000/products/99`.
- `pnpm test jour1` : 200, 404, 400 sur `/products/abc` (ParseIntPipe), et `OrdersService.total` (le test échoue au démarrage du module si l'injection est cassée).
