# Jour 2 : narrowing, `unknown`, `as const`, `satisfies`

## Énoncé
À partir du code fourni (`ROLES` et `Role`, déjà dans `jour2.ts`) :
- écris `readAge(input: unknown): number` qui renvoie la propriété `age` d'un objet `{ age: number }` et lève une `Error` dans tous les autres cas ;
- écris `isRole(x: unknown): x is Role` basée sur la constante `ROLES`.

Teste avec `{ age: 30 }`, `{ age: "30" }`, `null`, `"admin"` et `"root"` (`pnpm start jour2/jour2.ts`).

## Critère de réussite
- Aucun `any` dans le code.
- Les 5 cas donnent le résultat attendu.
- Tu sais expliquer en 3 phrases la différence entre `unknown` et `any` (en bas de `jour2.ts`).

## Vérification
`pnpm test jour2` vérifie les 5 cas, l'absence de `any` dans `jour2.ts` et que `isRole` affine bien le type.
