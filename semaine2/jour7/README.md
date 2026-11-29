# Jour 7 : tester un service et une route Nest

## Énoncé
Le code à tester est fourni dans `products/` : `ProductsService` (repository TypeORM) et `ProductsController` (`POST /products` validé par le `ZodValidationPipe` et le schéma du **jour 4**, à terminer d'abord).

Écris :
- 3 tests unitaires pour `ProductsService` dans `products/products.service.spec.ts` (cas nominal, produit introuvable, erreur levée par le repository), avec un repository simulé fourni via `getRepositoryToken(Product)` ;
- 2 tests e2e pour `POST /products` dans `products/products.e2e-spec.ts` (corps valide : 201 ; prix négatif : 400), avec SQLite en mémoire.

Puis casse volontairement le service (par exemple, renvoyer `null` au lieu de lever `NotFoundException` dans `findOne`) et relance les tests.

## Critère de réussite
- Les 5 tests passent.
- Service cassé volontairement : au moins un test échoue.

## Lancer
`pnpm test jour7`. Au départ, les 5 tests sont marqués `todo` : remplace chaque `it.todo` par un vrai test.
