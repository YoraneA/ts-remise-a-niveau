# Jour 2 : le cycle de vie d'une requête

## Énoncé
1. Crée un Middleware, un Guard, un Interceptor (un message avant et un après le handler) et un Pipe qui écrivent chacun un message numéroté en console, sur une route `GET /demo?q=test`.
2. **Écris sur papier l'ordre attendu avant de lancer.**
3. Ajoute un exception filter (`@Catch(HttpException)`) qui répond `{ error, path }`, et une route `GET /demo/boom` qui lève `new BadRequestException("oups")`. Regarde quels maillons s'affichent avant l'exception.

Pour que le test puisse vérifier l'ordre, chaque maillon appelle `step(...)` (fourni dans `trace.ts`, il fait aussi le `console.log` numéroté) avec ces noms exacts :
`"middleware"`, `"guard"`, `"interceptor:avant"`, `"pipe"`, `"controller"`, `"interceptor:après"`.

Le filtre répond `{ error: <message de l'exception>, path: <url demandée> }` avec le statut de l'exception.

Enregistre tout **dans les modules ou avec les décorateurs** (`configure()` pour le middleware, `@UseGuards`, `@UseInterceptors`, `@UseFilters` ou les providers `APP_GUARD` / `APP_INTERCEPTOR` / `APP_FILTER`), pas dans `main.ts` : le test construit l'application sans passer par `main.ts`.

## Critère de réussite
- L'ordre prévu correspond à la console : Middleware, Guard, Interceptor avant, Pipe, Controller, Interceptor après.
- Sur `/demo/boom`, la réponse JSON est celle du filtre.

## Lancer
`pnpm dev jour2/main.ts`, puis `curl "localhost:3000/demo?q=test"` et `curl -i localhost:3000/demo/boom`. Vérification : `pnpm test jour2`.
