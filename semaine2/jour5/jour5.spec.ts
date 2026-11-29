import { DataSource } from "typeorm";
import { createDataSource } from "./data-source";
import { findWithRelations, findWithoutRelations, seed } from "./jour5";

type Loaded = { name: string; category?: { name: string }; tags?: { name: string }[] };

describe("Jour 5 : entités et relations", () => {
  let ds: DataSource;

  beforeEach(async () => {
    ds = await createDataSource().initialize();
  });

  afterEach(async () => {
    if (ds?.isInitialized) await ds.destroy();
  });

  it("sans relations, category est undefined", async () => {
    const id = await seed(ds);
    const product = (await findWithoutRelations(ds, id)) as Loaded | null;
    expect(product).not.toBeNull();
    expect(product?.category).toBeUndefined();
  });

  it("avec relations, on obtient la catégorie et les 2 tags", async () => {
    const id = await seed(ds);
    const product = (await findWithRelations(ds, id)) as Loaded | null;
    expect(product?.category?.name).toEqual(expect.any(String));
    expect(product?.tags).toHaveLength(2);
  });

  it("la clé étrangère de la catégorie est une colonne de la table product", () => {
    const columns = ds.getMetadata("Product").columns.map((c) => c.databaseName);
    expect(columns).toContain("categoryId");
  });

  it("les tags passent par une table de jointure", () => {
    const tags = ds.getMetadata("Product").relations.find((r) => r.propertyName === "tags");
    expect(tags?.isManyToMany).toBe(true);
    expect(tags?.junctionEntityMetadata).toBeDefined();
  });
});
