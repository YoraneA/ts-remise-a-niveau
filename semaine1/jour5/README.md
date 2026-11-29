# Jour 5 : programmation fonctionnelle, les bases

## Énoncé
Réécris **sans aucune mutation**, avec `filter`, `map` et `reduce`, la version impérative ci-dessous (elle est recopiée en commentaire dans `jour5.ts`) :

```ts
let total = 0;
for (let i = 0; i < items.length; i++) {
  if (items[i].taxable) {
    items[i].price = items[i].price * 1.2; // TVA 20 %
  }
  total += items[i].price * items[i].qty;
}
```

## Critère de réussite
- La version réécrite renvoie un total de 22 (arrondi à 2 décimales).
- Le tableau `items` d'origine est inchangé après le calcul (le prix du stylo vaut toujours 2).

## Vérification
`pnpm test jour5` : total, `items` inchangé, et calcul sur des objets gelés (`Object.freeze`) : toute mutation lève une erreur.
