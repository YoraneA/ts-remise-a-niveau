import { defineConfig } from "vitest/config";

// Tests du jour 1 (fonction isEnabled autonome). Les apps et le paquet partagé ont leur propre configuration.
export default defineConfig({
  test: { include: ["jour1/**/*.test.ts"] },
});
