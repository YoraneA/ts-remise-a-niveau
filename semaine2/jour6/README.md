# Jour 6 : requêtes, transactions, migrations et problème du N+1

## Énoncé
Avec les entités du jour 5 (`../jour5/entities`) :
1. complète les entités : ajoute à `Product` une colonne `stock` (entier, défaut 10) et à `Category` la relation inverse `@OneToMany(() => Product, (p) => p.category) products` ;
2. `seedCategories()` insère 5 catégories ayant chacune 3 produits ;
3. active `logging: true` (déjà fait dans `main()`) et écris les deux versions pour lister toutes les catégories avec leurs produits : `listNPlusOne()` (une requête pour les catégories, puis une par catégorie) et `listWithJoin()` (une seule requête). Compte les requêtes SQL dans la console ;
4. écris une transaction `removeStockThenFail()` qui retire du stock à un produit puis lève une erreur volontaire.

## Critère de réussite
- La version N+1 exécute 6 requêtes, la version avec jointure 1.
- Après la transaction en erreur, le stock du produit est inchangé.

## Lancer
`pnpm start jour6/jour6.ts`. Vérification : `pnpm test jour6` (les requêtes `SELECT` sont comptées par un logger TypeORM).

Les migrations sont pratiquées en semaine 4 (jour 5).
