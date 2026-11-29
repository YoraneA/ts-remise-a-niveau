/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "node",
  rootDir: "src",
  testRegex: "\\.(spec|e2e-spec)\\.ts$",
  transform: {
    // diagnostics: false -> les erreurs de type n'empêchent pas les tests de tourner (voir `pnpm typecheck`)
    "^.+\\.ts$": ["ts-jest", { diagnostics: false }],
  },
  moduleFileExtensions: ["ts", "js", "json"],
};
