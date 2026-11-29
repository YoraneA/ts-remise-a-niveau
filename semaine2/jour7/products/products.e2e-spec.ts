// À ÉCRIRE : 2 tests e2e de POST /products.
//
// Pistes :
// - Test.createTestingModule({ imports: [AppModule] }) (../app.module : SQLite en mémoire)
// - app = moduleRef.createNestApplication(); await app.init();
// - request(app.getHttpServer()).post("/products").send({...}).expect(201)
// - penser à app.close() dans afterAll

describe("POST /products (e2e)", () => {
  it.todo("corps valide : 201");
  it.todo("prix négatif : 400");
});
