// À ÉCRIRE : 3 tests unitaires de ProductsService avec un repository simulé.
//
// Pistes :
// - Test.createTestingModule({ providers: [ProductsService, { provide: getRepositoryToken(Product), useValue: repoMock }] })
// - repoMock = { findOneBy: jest.fn(), find: jest.fn(), create: jest.fn(), save: jest.fn() }
// - repoMock.findOneBy.mockResolvedValue(...) / mockRejectedValue(...)
// - await expect(promesse).rejects.toBeInstanceOf(NotFoundException)

describe("ProductsService", () => {
  it.todo("findOne renvoie le produit trouvé par le repository (cas nominal)");
  it.todo("findOne lève NotFoundException quand le produit est introuvable");
  it.todo("findOne propage l'erreur levée par le repository");
});
