# Exercices du plan de remise à niveau React / NestJS (4 semaines)

## Consigne pour l'assistant qui prépare l'environnement

Je suis développeur PHP/Symfony et je me remets à niveau sur une stack TypeScript : TypeScript strict, NestJS, TypeORM, Zod, Lodash, Rambda, pnpm, React 18.3, TanStack Query, dnd-timeline, feature flags GitLab (client compatible Unleash), S3.

Prépare un environnement local avec ces exercices :

- Un monorepo pnpm (`pnpm-workspace.yaml`) avec un dossier par semaine (`semaine1/` à `semaine4/`) et, dedans, un dossier par jour (`jour1/` à `jour7/`).
- Dans chaque dossier de jour : un `README.md` avec l'énoncé et le critère de réussite, un fichier de départ avec des `TODO`, et chaque fois que c'est possible un fichier de test (Vitest ou Jest) qui vérifie le critère de réussite, pour que je sache si l'exercice est réussi.
- Semaine 1 : projet TypeScript simple, `tsconfig` en mode `strict`, exécution avec `tsx` ou équivalent.
- Semaine 2 : application NestJS de démonstration, TypeORM avec SQLite en mémoire (`better-sqlite3`), Zod, Jest et supertest.
- Semaine 3 : application React + TypeScript avec Vite, TanStack Query, `dnd-timeline`, Vitest, React Testing Library.
- Semaine 4 : monorepo pnpm avec `apps/api` (Nest), `apps/web` (React), `packages/shared` (schémas Zod partagés), un émulateur S3 local (MinIO ou LocalStack) si possible.
- Ne résous pas les exercices à ma place : donne seulement le squelette, les données de départ et les tests.

Le contenu complet des 28 exercices (+ le bilan final) suit.

---

# SEMAINE 1 : TypeScript et programmation fonctionnelle

## Jour 1 : types de base, `type` et `interface`, unions, mode strict

**Exercice.** Dans un fichier `jour1.ts`, définissez `Product` (`id`, `name`, `price`, `description` optionnelle) et `DiscountedProduct = Product & { discountPercent: number }`. Écrivez `finalPrice(p: DiscountedProduct): number` et `descriptionLength(p: Product): number`. Compilez avec `npx tsc --strict --noEmit jour1.ts`.

**Critère de réussite.** Appeler `finalPrice` avec un produit sans `discountPercent` provoque une erreur de compilation, et je sais expliquer en 2 phrases pourquoi `p.description.length` est refusé en mode strict.

## Jour 2 : narrowing, `unknown`, `as const`, `satisfies`

Code fourni dans le cours :

```ts
const ROLES = ["admin", "editor", "viewer"] as const;
type Role = (typeof ROLES)[number];
```

**Exercice.** Écrivez `readAge(input: unknown): number` qui renvoie la propriété `age` d'un objet `{ age: number }` et lève une `Error` dans tous les autres cas. Ajoutez `isRole(x: unknown): x is Role` basée sur la constante `ROLES`. Testez avec `{ age: 30 }`, `{ age: "30" }`, `null`, `"admin"` et `"root"`.

**Critère de réussite.** Aucun `any` dans le code, les 5 cas donnent le résultat attendu, et je sais expliquer en 3 phrases la différence entre `unknown` et `any`.

## Jour 3 : génériques et types utilitaires

Types fournis dans le cours :

```ts
type User = { id: number; name: string; email: string };
type UserUpdate = Partial<Omit<User, "id">>;
```

**Exercice.** Écrivez `indexBy<T, K extends keyof T>(items: T[], key: K): Map<T[K], T>` qui construit une `Map` indexant chaque élément par la valeur de sa propriété `key`. Écrivez aussi `applyUpdate(user: User, update: UserUpdate): User` qui renvoie un **nouvel** objet.

**Critère de réussite.** `indexBy(users, "email")` renvoie une `Map<string, User>`, `indexBy(users, "age")` ne compile pas, et `applyUpdate` ne modifie pas l'objet d'origine.

## Jour 4 : unions discriminées

**Exercice.** Modélisez un paiement avec trois états : `pending`, `paid` (avec `paidAt: Date`) et `failed` (avec `reason: string`). Écrivez `describe(payment)` avec un `switch` et une fonction `assertNever(x: never): never`. Ajoutez ensuite un quatrième état `refunded` (avec `refundedAt: Date`) **sans** modifier `describe`, observez l'erreur, puis corrigez.

**Critère de réussite.** Le compilateur signale l'oubli du cas `refunded` dans `describe` avant que je ne le traite.

## Jour 5 : programmation fonctionnelle, les bases

**Exercice.** Réécrire sans aucune mutation, avec `filter`, `map` et `reduce`, cette version impérative :

```ts
const items = [
  { name: "stylo", price: 2, qty: 3, taxable: true },
  { name: "cahier", price: 5, qty: 2, taxable: false },
  { name: "règle", price: 1, qty: 4, taxable: true },
];

let total = 0;
for (let i = 0; i < items.length; i++) {
  if (items[i].taxable) {
    items[i].price = items[i].price * 1.2; // TVA 20 %
  }
  total += items[i].price * items[i].qty;
}
```

**Critère de réussite.** La version réécrite renvoie un total de 22 (arrondi à 2 décimales) et le tableau `items` d'origine est inchangé après le calcul (le prix du stylo vaut toujours 2).

## Jour 6 : Lodash

Données :

```ts
const users = [
  { id: 1, role: "admin", email: "a@x.com" },
  { id: 2, role: "viewer", email: "b@x.com" },
  { id: 3, role: "viewer", email: "b@x.com" },
];
```

**Exercice.** Avec le tableau `users` : (1) obtenir le nombre d'utilisateurs par rôle avec Lodash ; (2) réécrire `groupBy` soi-même en TypeScript générique avec `reduce`, sans Lodash ; (3) créer une fonction `search` débouncée à 300 ms, l'appeler 5 fois de suite puis une 6ᵉ fois après 500 ms.

**Critère de réussite.** Mon `groupBy` donne le même résultat que celui de Lodash sur `users` (vérifié avec `isEqual`), et la console affiche 2 lignes pour les 6 appels de `search`.

## Jour 7 : Rambda

Données :

```ts
const orders = [
  { id: 1, customer: "Ada", status: "paid", amount: 30 },
  { id: 2, customer: "Linus", status: "pending", amount: 50 },
  { id: 3, customer: "Ada", status: "paid", amount: 20 },
  { id: 4, customer: "Grace", status: "paid", amount: 80 },
];
```

**Exercice.** Écrire avec un `pipe` Rambda (1) le total des commandes payées de plus de 25, puis (2) la liste, sans doublon, des clients concernés. Réécrire ensuite (1) en JavaScript natif. (Attention : selon la version de Rambda, `pipe` prend la valeur en premier argument ou s'écrit `pipe(f, g)(valeur)`.)

**Critère de réussite.** Le résultat est 110 et `["Ada", "Grace"]`, et les deux versions de (1) donnent le même résultat.

---

# SEMAINE 2 : NestJS, Zod et TypeORM

Prérequis : une application Nest de démonstration. Pour TypeORM, SQLite en mémoire (`better-sqlite3`), `synchronize: true` réservé aux exercices.

## Jour 1 : modules, providers et injection de dépendances

**Exercice.** Créer `ProductsModule` (service avec une liste en mémoire, controller avec `GET /products` et `GET /products/:id` qui lève `NotFoundException` si l'id est inconnu, et `ParseIntPipe` sur l'id). Créer ensuite `OrdersModule` dont le service injecte `ProductsService`. Retirer volontairement `exports` et lire l'erreur de Nest, puis corriger.

**Critère de réussite.** `GET /products/1` répond 200, `GET /products/99` répond 404, et je sais expliquer en 2 phrases pourquoi l'injection échoue sans `exports`.

## Jour 2 : le cycle de vie d'une requête

**Exercice.** Créer un Middleware, un Guard, un Interceptor (avec un message avant et un après le handler) et un Pipe qui écrivent chacun un message numéroté en console, sur une route `GET /demo?q=test`. Écrire sur papier l'ordre attendu avant de lancer. Ajouter un exception filter (`@Catch(HttpException)`) qui répond `{ error, path }`, et une route `GET /demo/boom` qui lève `new BadRequestException("oups")`. Regarder quels maillons s'affichent avant l'exception.

**Critère de réussite.** L'ordre prévu correspond à la console (Middleware, Guard, Interceptor avant, Pipe, Controller, Interceptor après), et sur `/demo/boom` la réponse JSON est celle du filtre.

## Jour 3 : Zod, schémas et types dérivés

Schémas à écrire sans copier (décrits dans le cours) :

- `CreateUserSchema` : `email` (trim, lowercase, email), `age` (entier ≥ 18), `role` (enum `admin` | `editor` | `viewer`).
- `PasswordForm` : `password` (min 8) et `confirm`, avec un `refine` qui vérifie l'égalité et place l'erreur sur `confirm`.
- `Payment` : `z.discriminatedUnion("status", ...)` avec `pending`, `paid` (avec `paidAt: z.coerce.date()`), `failed` (avec `reason`).

**Exercice.** Écrire les trois schémas. Tester `CreateUserSchema` avec 3 entrées invalides différentes et afficher les messages. Tester `Payment` avec `{ status: "paid", paidAt: "2025-01-31" }` et vérifier que `paidAt` est converti en `Date`.

**Critère de réussite.** Aucune interface écrite à la main pour ces types, chaque entrée invalide produit un message lisible, et l'email `"  ADA@Mail.com "` valide devient `"ada@mail.com"`.

## Jour 4 : Zod dans Nest

**Exercice.** Ajouter `POST /products` avec un schéma `{ name: string (trim, min 2), price: number > 0 }` et un `ZodValidationPipe` générique. Tester avec `curl` : un corps valide, un corps avec `price: -5`, un corps sans `name`.

**Critère de réussite.** Le corps valide répond 201 avec le nom déjà nettoyé (espaces retirés) ; les deux autres répondent 400 avec une liste d'erreurs indiquant le champ concerné.

## Jour 5 : TypeORM, entités et relations

**Exercice.** Avec SQLite en mémoire et `synchronize: true`, créer les entités `Category`, `Tag` et `Product` (Product : id, name, price décimal ; ManyToOne vers Category ; ManyToMany vers Tag avec `@JoinTable()`). Insérer une catégorie, deux tags et un produit lié à la catégorie et aux deux tags. Relire le produit une fois sans `relations`, une fois avec.

**Critère de réussite.** Sans `relations`, `product.category` est `undefined` ; avec, on obtient la catégorie et les 2 tags. Je sais expliquer dans quelle table se trouve la clé étrangère de la catégorie.

## Jour 6 : requêtes, transactions, migrations et problème du N+1

**Exercice.** Avec les entités du jour 5, insérer 5 catégories ayant chacune 3 produits. Activer `logging: true` dans la configuration et écrire les deux versions (N+1 et jointure) pour lister toutes les catégories avec leurs produits. Compter les requêtes SQL dans la console. Écrire ensuite une transaction qui retire du stock à un produit puis lève une erreur volontaire.

**Critère de réussite.** La version N+1 exécute 6 requêtes, la version avec jointure 1, et après la transaction en erreur le stock du produit est inchangé.

## Jour 7 : tester un service et une route Nest

**Exercice.** Écrire 3 tests unitaires pour `ProductsService` (cas nominal, produit introuvable, erreur levée par le repository) avec un repository simulé (`getRepositoryToken`) et 2 tests e2e pour `POST /products` (corps valide : 201 ; prix négatif : 400).

**Critère de réussite.** Les 5 tests passent. Si on casse volontairement le service (par exemple en renvoyant `null` au lieu de lever l'exception), au moins un test échoue.

---

# SEMAINE 3 : React 18 et timeline

Prérequis : application React + TypeScript (Vite), React Developer Tools (Profiler).

## Jour 1 : composants, props, état et re-rendus

**Exercice.** Reproduire un composant `Counter` (props `label`, état `count`, `console.log("render", label)`) affiché deux fois dans un `App` avec un bouton « Inverser » qui inverse l'ordre de la liste. Cliquer 3 fois sur le compteur A, puis sur Inverser : le compteur 3 doit suivre A. Remplacer ensuite `key={item.id}` par `key={index}` et recommencer. Noter avant chaque clic combien de lignes `render` sont prévues dans la console.

**Critère de réussite.** Les lignes `render` sont correctement prédites, la différence entre les deux types de clés est observée, et je sais expliquer en 2 phrases pourquoi l'index pose problème.

## Jour 2 : `useEffect` et quand ne pas l'utiliser

**Exercice.** (1) Écrire volontairement la mauvaise version (liste filtrée par effet + `useState`) puis la bonne (valeur dérivée), avec un champ de recherche et une liste de 20 noms. (2) Écrire une horloge qui affiche les secondes écoulées avec un `setInterval` et son cleanup. (3) Retirer le cleanup et observer le comportement en mode strict.

**Critère de réussite.** Les deux versions de (1) affichent la même liste, mais la bonne produit un rendu de moins par frappe (vérifié avec un `console.log`). Sans cleanup, le compteur avance trop vite.

## Jour 3 : `useMemo`, `useCallback`, `useRef`, `memo`

**Exercice.** Afficher 1 000 lignes (`Row` en `memo`, liste avec `useCallback` pour `onSelect`). Cliquer sur une ligne en observant le Profiler : (1) version sans `memo`, (2) avec `memo` et `useCallback`, (3) avec `memo` mais une fonction en ligne `onSelect={(id) => setSelected(id)}`.

**Critère de réussite.** En (2), seule la ligne dont la sélection change se re-rend ; en (1) et (3) les 1 000 lignes se re-rendent. Je sais expliquer pourquoi (3) annule l'effet de `memo`.

## Jour 4 : `useReducer`, `useContext` et état dérivé

**Exercice.** Construire un panier avec un reducer (actions `add`, `remove`, puis ajouter `clear` et `increment`) et un contexte (`CartProvider`, hook `useCart` qui lève une erreur hors provider) : un composant liste de produits avec un bouton Ajouter, un composant panier avec le total et un bouton Retirer.

**Critère de réussite.** Aucun `useState` ne contient le total ou le nombre d'articles (ils sont calculés), le compilateur signale un `switch` non exhaustif quand une action est ajoutée sans être traitée, et `useCart` hors du provider lève l'erreur prévue.

## Jour 5 : ce que React 18 change

**Exercice.** Générer 20 000 chaînes, les afficher dans une liste filtrée par un champ de recherche, dans deux versions : avec `query` directement, puis avec `useDeferredValue`. Taper vite dans le champ. Ajouter ensuite un `useEffect` qui logge « monté » et, dans son cleanup, « nettoyé », et lire la console en mode strict.

**Critère de réussite.** Dans la version avec `useDeferredValue`, le champ de saisie reste fluide pendant que la liste se met à jour. Je sais expliquer en 2 phrases pourquoi « monté » apparaît deux fois en développement.

## Jour 6 : récupérer des données côté front

**Exercice.** Brancher un composant `Products` (`useQuery`, états chargement / erreur / liste) et un composant `AddProduct` (`useMutation` + `invalidateQueries`) sur l'API `GET /products` et `POST /products` de la semaine 2 (CORS activé avec `app.enableCors()` ou proxy Vite). Arrêter le serveur pour provoquer une erreur, puis le relancer.

**Critère de réussite.** On voit successivement « Chargement... », la liste, puis un message d'erreur serveur arrêté. Après un clic sur Ajouter, la liste se met à jour sans recharger la page.

## Jour 7 : lire une timeline `dnd-timeline`

**Exercice.** Installer `dnd-timeline` et construire, à partir de son README, une timeline avec 2 lignes et 3 items. Garder les items dans un `useState`. À chaque fin de déplacement ou de redimensionnement, mettre l'état à jour de façon immuable et afficher dans la console l'id de l'item, son nouveau début et sa nouvelle fin.

**Critère de réussite.** Quand un item est déplacé vers l'autre ligne, la console affiche des valeurs cohérentes et l'item reste à sa nouvelle place après un autre rendu. Je dessine en 6 lignes le flux : glisser, gestionnaire, `setItems`, nouveau rendu.

---

# SEMAINE 4 : feature flags, S3, pnpm et mini-application

## Jour 1 : comprendre les feature flags

Code fourni dans le cours : une fonction `isEnabled(name, userId?)` avec une configuration `flags` (`nouvelle_timeline` : enabled, rolloutPercent 50 ; `export_pdf` : enabled false) et une fonction `bucket(userId)` qui transforme un identifiant en nombre stable entre 0 et 99 (`h = (h * 31 + charCode) >>> 0`, puis `h % 100`).

**Exercice.** Recopier `isEnabled` et tester avec `export_pdf`, un flag inconnu, `nouvelle_timeline` sans `userId`, puis sur 1 000 identifiants (`"user-0"` à `"user-999"`) pour `nouvelle_timeline`.

**Critère de réussite.** Un même identifiant donne toujours le même résultat, le nombre d'identifiants activés sur les 1 000 est proche de 500, et je sais expliquer en 2 phrases pourquoi un flag inconnu doit renvoyer `false`.

## Jour 2 : utiliser un flag dans Nest et dans React

**Exercice.** Reprendre `isEnabled` du jour 1 dans un `FeatureFlagService` Nest. Ajouter `GET /flags` qui renvoie l'état des flags, un guard `FeatureFlagGuard` avec un décorateur `@RequireFlag(name)` (via `SetMetadata` et `Reflector`) sur une route `GET /timeline`, puis un provider React qui charge `/flags` et un hook `useFeatureFlag`. Écrire un test unitaire du guard pour les deux états.

**Critère de réussite.** Flag éteint : `GET /timeline` répond 404 et l'interface affiche l'ancien écran. Flag allumé : la route répond 200 et le nouvel écran s'affiche. Les deux tests du guard passent.

## Jour 3 : S3 et URL pré-signées

**Exercice.** Lancer un serveur compatible S3 en local (MinIO ou LocalStack) et créer un bucket. Configurer le client AWS SDK v3 avec son `endpoint` et `forcePathStyle: true`. Écrire `POST /uploads` qui valide avec Zod que `contentType` est `image/png` ou `image/jpeg`, puis renvoie `{ url, key }` (URL pré-signée en PUT). Envoyer un fichier avec `curl -X PUT --upload-file photo.png -H "Content-Type: image/png" "<url>"`, puis le lire via une URL de téléchargement pré-signée.

**Critère de réussite.** L'envoi réussit avec l'URL pré-signée, `contentType: "text/html"` est refusé par l'API (400), et avec `expiresIn: 5` l'URL est refusée par S3 après 10 secondes.

## Jour 4 : pnpm et monorepo

**Exercice.** Créer un dépôt avec `apps/api`, `apps/web` et `packages/shared`. Dans `shared`, écrire un schéma Zod `CreateProductSchema` et exporter son type. L'importer dans `api` et dans `web` avec `workspace:*`. Modifier le schéma (ajouter un champ obligatoire) et observer les erreurs de types dans les deux applications. Lancer ensuite `pnpm --filter api build`.

**Critère de réussite.** Le changement dans `shared` provoque des erreurs de compilation dans `api` et dans `web`, `pnpm install --frozen-lockfile` réussit sur un clone propre, et l'ajout d'une dépendance à `api` ne modifie que `apps/api/package.json` et le lockfile.

## Jours 5 à 7 : mini-application de tâches, de bout en bout

Liste de tâches (titre, statut `todo` / `doing` / `done`, date d'échéance facultative), livrée derrière un feature flag `tasks_v2`. Réutiliser le monorepo du jour 4 (schémas dans `packages/shared`).

### Jour 5 : la couche données

**Exercice.** Écrire les schémas partagés (`TaskStatus`, `CreateTaskSchema` avec `title` trim 1 à 120 caractères et `dueDate` coercée en date optionnelle, `UpdateTaskSchema` avec `status`), l'entité `Task` (id, title, status par défaut `todo`, dueDate nullable, createdAt) et la migration qui crée la table (avec `up` et `down`). Exécuter la migration, l'annuler, la rejouer. Ajouter une contrainte : `dueDate` ne peut pas être dans le passé à la création (`refine` dans `CreateTaskSchema`).

**Critère de réussite.** Le cycle migration, annulation, rejeu fonctionne, `CreateTaskSchema.safeParse({ title: "  " })` échoue, et une date passée est refusée avec un message lisible.

### Jour 6 : l'API et ses tests

**Exercice.** Implémenter `GET /tasks`, `POST /tasks` (corps validé par `ZodValidationPipe`) et `PATCH /tasks/:id` (changement de statut), toutes protégées par `@RequireFlag("tasks_v2")`. Écrire 4 tests unitaires du service (création, liste, changement de statut, tâche introuvable) et 4 tests e2e : flag éteint (404), flag allumé avec corps valide (201), titre vide (400), statut inconnu sur `PATCH` (400).

**Critère de réussite.** Les 8 tests passent, et chacun des 3 cas d'erreur est couvert par un test qui échoue si on retire la validation ou le guard correspondant.

### Jour 7 : l'écran, puis la relecture

**Exercice.** Construire l'écran : liste (TanStack Query, états chargement / erreur / vide), formulaire de création (validé avec `CreateTaskSchema` importé du paquet partagé) et bouton de changement de statut (`useMutation` + invalidation). Afficher l'ancien écran quand le flag est éteint. Relire ensuite le diff complet avec cette grille : (1) aucun `any` ; (2) chaque entrée externe est validée ; (3) la fonctionnalité est inaccessible flag éteint, côté API **et** côté interface ; (4) les états chargement, erreur et vide sont gérés ; (5) aucune mutation de données en place ; (6) les tests couvrent les deux états du flag.

**Critère de réussite.** Flag allumé, je crée une tâche, la termine, et la liste se met à jour sans recharger. Flag éteint, l'ancien écran s'affiche et `GET /tasks` répond 404. Les 6 points de la grille sont validés par écrit.

---

# BILAN FINAL

- **Autonomie full stack.** Ajouter à la mini-application de la semaine 4 une fonctionnalité non guidée : des commentaires sur une tâche (modèle, migration, routes validées, écran, tests). *Critère : terminée en une journée en consultant la documentation, avec une note de chaque point de blocage.*
- **Lecture de types.** Prendre 3 types complexes de la documentation de Zod, de TypeORM ou de TanStack Query et expliquer chacun à l'écrit. *Critère : les explications restent justes quand on les teste dans un éditeur avec un petit exemple.*
- **Relecture de code.** Appliquer la grille en 6 points du jour 7 de la semaine 4 à la fonctionnalité de commentaires. *Critère : chaque point est validé par écrit, avec la ligne de code qui le prouve.*
- **Plan d'approfondissement.** Écrire 3 sujets à creuser ensuite (par exemple performance React, optimisation de requêtes TypeORM, tests e2e), chacun avec une raison en une phrase et un premier exercice daté. *Critère : la première action est placée dans l'agenda.*
