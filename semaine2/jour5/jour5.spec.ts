import { readFileSync } from "fs";
import { join } from "path";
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

  it("price est une colonne décimale", () => {
    const price = ds.getMetadata("Product").findColumnWithPropertyName("price");
    expect(price).toBeDefined();
    expect(["decimal", "numeric"]).toContain(ds.driver.normalizeType(price!));
  });

  it("la relation ManyToOne n'a pas de côté inverse (Category n'a pas de OneToMany)", () => {
    const category = ds.getMetadata("Product").relations.find((r) => r.propertyName === "category");
    expect(category?.isManyToOne).toBe(true);
    expect(category?.givenInverseSidePropertyFactory).toBeUndefined();
  });

  it("la question sur la clé étrangère a reçu une réponse en bas de jour5.ts", () => {
    const source = readFileSync(join(__dirname, "jour5.ts"), "utf8");
    const marker = "Dans quelle table se trouve la clé étrangère";
    const answer = source.slice(source.indexOf(marker)).split("\n").slice(1).join("\n");
    expect(source).toContain(marker);
    expect(answer.replace(/\/\/|\/\*|\*\/|\*/g, "").trim()).not.toMatch(/^(TODO)?$/);
    expect(answer.toLowerCase()).toContain("product");
  });
});
