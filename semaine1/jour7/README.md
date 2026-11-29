# Jour 7 : Rambda

## Énoncé
Avec `orders` (dans `jour7.ts`) :
1. écris avec un `pipe` Rambda le total des commandes payées de plus de 25 ;
2. écris avec un `pipe` Rambda la liste, sans doublon, des clients concernés ;
3. réécris (1) en JavaScript natif.

Attention : selon la version de Rambda, `pipe` prend la valeur en premier argument ou s'écrit `pipe(f, g)(valeur)`. La version installée est dans `node_modules/rambda/package.json` : lis ses types (`node_modules/rambda/index.d.ts`).

## Critère de réussite
Le résultat est 110 et `["Ada", "Grace"]`, et les deux versions de (1) donnent le même résultat.

## Vérification
`pnpm test jour7` (valeurs, égalité des deux versions, présence d'un `pipe` importé de `rambda`).
