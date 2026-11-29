import { pathToFileURL } from "node:url";

/** Exécute `fn` seulement quand le fichier est lancé directement (`pnpm start jourN/jourN.ts`), pas quand il est importé par un test. */
export function runIfMain(importMetaUrl: string, fn: () => void | Promise<void>): void {
  const entry = process.argv[1];
  if (entry && importMetaUrl === pathToFileURL(entry).href) void fn();
}
