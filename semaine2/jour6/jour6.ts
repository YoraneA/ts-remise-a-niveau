import { DataSource } from "typeorm";
import { createDataSource } from "../jour5/data-source";
import { Category } from "../jour5/entities/category.entity";

export type CategoryWithProducts = { name: string; products: { name: string }[] };

/** 5 catégories, 3 produits chacune. */
export async function seedCategories(ds: DataSource): Promise<void> {
  // TODO
  throw new Error("TODO");
}

/** 1 requête pour les catégories, puis 1 requête de produits par catégorie. */
export async function listNPlusOne(ds: DataSource): Promise<CategoryWithProducts[]> {
  // TODO
  throw new Error("TODO");
}

/** Une seule requête, avec jointure. */
export async function listWithJoin(ds: DataSource): Promise<CategoryWithProducts[]> {
  // TODO
  throw new Error("TODO");
}

/** Dans une transaction : retire `qty` au stock du produit, puis lève une erreur volontaire. */
export async function removeStockThenFail(ds: DataSource, productId: number, qty: number): Promise<void> {
  // TODO : ds.transaction(async (manager) => { ... throw new Error("erreur volontaire"); })
  throw new Error("TODO");
}

async function main() {
  const ds = await createDataSource({ logging: true }).initialize();
  await seedCategories(ds);
  console.log("----- N+1 -----");
  await listNPlusOne(ds);
  console.log("----- jointure -----");
  await listWithJoin(ds);
  await ds.destroy();
}

if (require.main === module) void main();

void Category;
