# Jour 1 : comprendre les feature flags

## Énoncé
Le cours fournit une fonction `isEnabled(name, userId?)` avec :
- une configuration `flags` : `nouvelle_timeline` (enabled, `rolloutPercent` 50) et `export_pdf` (enabled `false`), déjà dans `flags.ts` ;
- une fonction `bucket(userId)` qui transforme un identifiant en nombre stable entre 0 et 99 : pour chaque caractère, `h = (h * 31 + charCode) >>> 0`, puis `h % 100`.

Recopie `bucket` et `isEnabled` dans `flags.ts`, puis teste-les (`pnpm exec tsx jour1/flags.ts`) avec `export_pdf`, un flag inconnu, `nouvelle_timeline` sans `userId`, puis sur 1 000 identifiants (`"user-0"` à `"user-999"`) pour `nouvelle_timeline`.

Le comportement de `nouvelle_timeline` sans `userId` n'est pas imposé : décide-le et justifie-le en commentaire.

## Critère de réussite
- Un même identifiant donne toujours le même résultat.
- Le nombre d'identifiants activés sur les 1 000 est proche de 500.
- Tu sais expliquer en 2 phrases pourquoi un flag inconnu doit renvoyer `false` (en bas de `flags.ts`).

## Vérification
`pnpm test` (depuis `semaine4/`).
