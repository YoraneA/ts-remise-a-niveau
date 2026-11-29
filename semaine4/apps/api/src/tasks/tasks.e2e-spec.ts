// À ÉCRIRE (jour 6) : 4 tests e2e.
//
// Pistes :
// - TypeORM en mémoire pour les tests : TypeOrmModule.forRoot({ type: "better-sqlite3", database: ":memory:", entities: [Task], synchronize: true })
// - piloter le flag : .overrideProvider(FeatureFlagService).useValue({ isEnabled: () => true, all: () => ({}) })
// - chacun des 3 cas d'erreur doit ÉCHOUER si on retire la validation ou le guard correspondant : vérifie-le en les retirant.
describe("Tasks (e2e)", () => {
  it.todo("flag éteint : GET /tasks répond 404");
  it.todo("flag allumé, corps valide : POST /tasks répond 201");
  it.todo("titre vide : POST /tasks répond 400");
  it.todo("statut inconnu : PATCH /tasks/:id répond 400");
});
