# Jour 4 : `useReducer`, `useContext` et état dérivé

## Énoncé
Construis un panier :
- un reducer `cartReducer` (`cartReducer.ts`) avec les actions `add` et `remove`, puis ajoute `clear` et `increment` ;
- un contexte (`CartContext.tsx`) : `CartProvider`, et un hook `useCart` qui lève une erreur hors du provider (message contenant `CartProvider`) ;
- `ProductList` : la liste des produits (`products.ts`), chaque produit dans un `<li>` avec un bouton « Ajouter » ;
- `Cart` : le total (`Total : 12 €`), et un bouton « Retirer » par ligne.

Les sélecteurs `cartTotal` et `cartCount` calculent le total et le nombre d'articles à partir de l'état.

## Critère de réussite
- Aucun `useState` ne contient le total ou le nombre d'articles (ils sont calculés).
- Le compilateur signale un `switch` non exhaustif quand une action est ajoutée sans être traitée (`assertNever` + `pnpm typecheck`).
- `useCart` hors du provider lève l'erreur prévue.

## Vérification
`pnpm test jour4` : reducer (4 actions), immutabilité de l'état, total affiché, erreur hors provider, aucun `useState` dans le dossier.
