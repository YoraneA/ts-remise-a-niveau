import { DataSource, Logger } from "typeorm";
import { createDataSource } from "../jour5/data-source";
import { listNPlusOne, listWithJoin, removeStockThenFail, seedCategories } from "./jour6";

class SelectCounter implements Logger {
  selects: string[] = [];
  all: string[] = [];
  logQuery(query: string) {
    this.all.push(query);
    if (/^\s*SELECT/i.test(query)) this.selects.push(query);
  }
  logQueryError() {}
  logQuerySlow() {}
  logSchemaBuild() {}
  logMigration() {}
  log() {}
}

describe("Jour 6 : N+1 et transactions", () => {
  let ds: DataSource;
  let counter: SelectCounter;

  beforeEach(async () => {
    counter = new SelectCounter();
    ds = await createDataSource({ logger: counter }).initialize();
    await seedCategories(ds);
    counter.selects = [];
  });

  afterEach(async () => {
    if (ds?.isInitialized) await ds.destroy();
  });

  it("le seed crée 5 catégories de 3 produits", async () => {
    expect(await ds.getRepository("Category").count()).toBe(5);
    expect(await ds.getRepository("Product").count()).toBe(15);
  });

  it("version N+1 : 6 requêtes", async () => {
    const result = await listNPlusOne(ds);
    expect(result).toHaveLength(5);
    expect(result.every((c) => c.products.length === 3)).toBe(true);
    expect(counter.selects).toHaveLength(6);
  });

  it("version jointure : 1 requête, même résultat", async () => {
    const result = await listWithJoin(ds);
    expect(result).toHaveLength(5);
    expect(result.every((c) => c.products.length === 3)).toBe(true);
    expect(counter.selects).toHaveLength(1);
  });

  it("transaction en erreur : le stock est inchangé", async () => {
    const repo = ds.getRepository<{ id: number; stock: number }>("Product");
    const product = await repo.findOneByOrFail({ id: 1 });
    expect(product.stock).toBe(10);
    counter.all = [];
    await expect(removeStockThenFail(ds, product.id, 3)).rejects.toThrow();
    expect(counter.all.some((q) => /^\s*UPDATE/i.test(q))).toBe(true); // le stock a bien été modifié dans la transaction
    expect(counter.all.some((q) => /ROLLBACK/i.test(q))).toBe(true);
    const after = await repo.findOneByOrFail({ id: product.id });
    expect(after.stock).toBe(product.stock);
  });
});
