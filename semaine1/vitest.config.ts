import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["jour*/**/*.test.ts"],
    // Les fichiers *.test-d.ts vérifient les TYPES (erreurs de compilation attendues, types inférés).
    typecheck: {
      enabled: true,
      include: ["jour*/**/*.test-d.ts"],
      ignoreSourceErrors: true,
    },
  },
});
