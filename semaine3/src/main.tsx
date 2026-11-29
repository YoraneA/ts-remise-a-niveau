import { lazy, StrictMode, Suspense, type ComponentType, type LazyExoticComponent } from "react";
import { createRoot } from "react-dom/client";

// Chaque jour expose un composant App par défaut dans jourN/App.tsx.
const days: Record<string, LazyExoticComponent<ComponentType>> = {
  "1": lazy(() => import("../jour1/App.tsx")),
  "2": lazy(() => import("../jour2/App.tsx")),
  "3": lazy(() => import("../jour3/App.tsx")),
  "4": lazy(() => import("../jour4/App.tsx")),
  "5": lazy(() => import("../jour5/App.tsx")),
  "6": lazy(() => import("../jour6/App.tsx")),
  "7": lazy(() => import("../jour7/App.tsx")),
};

const current = new URLSearchParams(window.location.search).get("jour") ?? "1";
const Day = days[current];

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <nav style={{ display: "flex", gap: 12, marginBottom: 16, fontFamily: "sans-serif" }}>
      {Object.keys(days).map((d) => (
        <a key={d} href={`?jour=${d}`} style={{ fontWeight: d === current ? "bold" : "normal" }}>
          Jour {d}
        </a>
      ))}
    </nav>
    <Suspense fallback={<p>Chargement du jour…</p>}>{Day ? <Day /> : <p>Jour inconnu</p>}</Suspense>
  </StrictMode>,
);
