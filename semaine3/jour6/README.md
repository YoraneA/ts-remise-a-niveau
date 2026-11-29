# Jour 6 : récupérer des données côté front

## Énoncé
Branche sur l'API de la semaine 2 (`GET /products` et `POST /products` du **jour 4**) :
- `Products` : `useQuery`, avec les états chargement (« Chargement... »), erreur (un message contenant « Erreur ») et liste (un `<li>` par produit) ;
- `AddProduct` : formulaire (champs « Nom » et « Prix », bouton « Ajouter ») avec `useMutation` + `invalidateQueries`.

Les appels HTTP sont fournis dans `api.ts` (`/api/products`, redirigé vers `http://localhost:3000` par le proxy Vite : pas besoin de CORS). Le `QueryClientProvider` est déjà dans `App.tsx` : les composants ne créent pas leur propre client.

Arrête le serveur pour provoquer une erreur, puis relance-le.

## Lancer
1. Terminal 1 : `cd ../semaine2 && pnpm dev jour4/main.ts` (le jour 4 de la semaine 2 doit être fait).
2. Terminal 2 : `pnpm dev`, puis http://localhost:5173/?jour=6.

## Critère de réussite
- On voit successivement « Chargement... », la liste, puis un message d'erreur quand le serveur est arrêté.
- Après un clic sur Ajouter, la liste se met à jour sans recharger la page.

## Vérification
`pnpm test jour6` (avec un `fetch` simulé : pas besoin du serveur).
