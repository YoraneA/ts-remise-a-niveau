# Semaine 3 : React 18 et timeline

Application React 18.3 + TypeScript avec Vite, TanStack Query, `dnd-timeline`, Vitest et React Testing Library.

## Commandes (depuis `semaine3/`)

| Commande | Effet |
|---|---|
| `pnpm dev` | lance l'appli sur http://localhost:5173 ; `?jour=3` affiche le jour 3 |
| `pnpm test` | lance les tests en continu |
| `pnpm test jour4` | seulement les tests du jour 4 |
| `pnpm typecheck` | vérification des types |

L'appli est rendue en `StrictMode` (`src/main.tsx`), comme une appli React récente : en développement, les composants sont rendus deux fois et les effets montés, démontés puis remontés.

Installe l'extension **React Developer Tools** (Chrome ou Firefox) pour l'onglet Profiler (jours 1 et 3).

Au départ, les tests échouent : c'est normal, c'est à toi de remplir les `TODO`.
