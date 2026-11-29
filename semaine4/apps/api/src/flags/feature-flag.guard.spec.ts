// À ÉCRIRE (jour 2) : test unitaire du guard pour les deux états du flag.
//
// Pistes :
// - instancier directement : new FeatureFlagGuard(reflector, flagServiceMock)
// - reflector = { getAllAndOverride: jest.fn().mockReturnValue("nouvelle_timeline") } as unknown as Reflector
// - flagServiceMock = { isEnabled: jest.fn().mockReturnValue(true) } as unknown as FeatureFlagService
// - un faux ExecutionContext : { getHandler: () => ..., getClass: () => ..., switchToHttp: () => ({ getRequest: () => ({ headers: {} }) }) }

describe("FeatureFlagGuard", () => {
  it.todo("laisse passer quand le flag est allumé");
  it.todo("répond 404 (NotFoundException) quand le flag est éteint");
});
