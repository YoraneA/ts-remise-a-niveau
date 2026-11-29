import { readFileSync } from "node:fs";

/** Renvoie true si le fichier contient le mot-clé `any` en dehors des commentaires. */
export function containsAny(filePath: string): boolean {
  const code = readFileSync(filePath, "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "")
    .replace(/(["'`])(?:\\.|(?!\1).)*\1/g, '""');
  return /\bany\b/.test(code);
}
