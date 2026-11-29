// Jour 1 : comprendre les feature flags
import { pathToFileURL } from "node:url";

export type FlagConfig = { enabled: boolean; rolloutPercent?: number };

// Configuration fournie dans le cours
export const flags: Record<string, FlagConfig> = {
  nouvelle_timeline: { enabled: true, rolloutPercent: 50 },
  export_pdf: { enabled: false },
};

/** Nombre stable entre 0 et 99 : h = (h * 31 + charCode) >>> 0 pour chaque caractère, puis h % 100. */
export function bucket(userId: string): number {
  // TODO
  throw new Error("TODO");
}

export function isEnabled(name: string, userId?: string): boolean {
  // TODO : flag inconnu -> false ; enabled false -> false ; rolloutPercent -> bucket(userId) < rolloutPercent
  throw new Error("TODO");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // TODO : essayer export_pdf, un flag inconnu, nouvelle_timeline sans userId, puis compter sur user-0 … user-999
}

// Choix pour nouvelle_timeline sans userId, et pourquoi :
// TODO

// Pourquoi un flag inconnu doit renvoyer false (2 phrases) :
// TODO
