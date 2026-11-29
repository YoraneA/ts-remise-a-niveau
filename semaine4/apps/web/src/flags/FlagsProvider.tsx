import type { ReactNode } from "react";

// TODO (jour 2) : charger GET /api/flags (TanStack Query ou useEffect), envoyer l'en-tête x-user-id
// (par exemple un identifiant gardé dans localStorage), et exposer le résultat dans un contexte.
// Pendant le chargement ou en cas d'erreur, tous les flags valent false.
export function FlagsProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
