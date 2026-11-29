# Jour 5 : TypeORM, entités et relations

## Énoncé
Avec SQLite en mémoire et `synchronize: true` (déjà configuré dans `data-source.ts`) :
1. crée les entités `Category`, `Tag` et `Product` dans `entities/` (Product : `id`, `name`, `price` décimal ; `ManyToOne` vers Category ; `ManyToMany` vers Tag avec `@JoinTable()`) ;
2. dans `jour5.ts`, `seed()` insère une catégorie, deux tags et un produit lié à la catégorie et aux deux tags, puis renvoie l'id du produit ;
3. relis le produit une fois sans `relations` (`findWithoutRelations`), une fois avec (`findWithRelations`).

`pnpm start jour5/jour5.ts` exécute le tout avec `logging: true` : lis le SQL généré.

## Critère de réussite
- Sans `relations`, `product.category` est `undefined` ; avec, on obtient la catégorie et les 2 tags.
- Tu sais expliquer dans quelle table se trouve la clé étrangère de la catégorie (en bas de `jour5.ts`).

## Vérification
`pnpm test jour5`.

Les entités sont réutilisées au jour 6.
