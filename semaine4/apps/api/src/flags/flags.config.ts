// Fourni : configuration des flags (dans la vraie vie, elle viendrait de GitLab via un client compatible Unleash).
export type FlagConfig = { enabled: boolean; rolloutPercent?: number };

export const flagsConfig: Record<string, FlagConfig> = {
  nouvelle_timeline: { enabled: true, rolloutPercent: 50 },
  export_pdf: { enabled: false },
  tasks_v2: { enabled: false }, // jours 5 à 7
};
