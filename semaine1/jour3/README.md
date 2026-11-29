# Jour 3 : génériques et types utilitaires

## Énoncé
Avec les types fournis (`User`, `UserUpdate`, déjà dans `jour3.ts`) :
- écris `indexBy<T, K extends keyof T>(items: T[], key: K): Map<T[K], T>` qui construit une `Map` indexant chaque élément par la valeur de sa propriété `key` ;
- écris `applyUpdate(user: User, update: UserUpdate): User` qui renvoie un **nouvel** objet.

## Critère de réussite
- `indexBy(users, "email")` renvoie une `Map<string, User>`.
- `indexBy(users, "age")` ne compile pas.
- `applyUpdate` ne modifie pas l'objet d'origine.

## Vérification
`pnpm test jour3` (valeurs, immutabilité, type de retour, erreur de compilation sur `"age"`).
