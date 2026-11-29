import { DataSource } from "typeorm";
import { createDataSource } from "./data-source";
import { Product } from "./entities/product.entity";

/** Insère une catégorie, deux tags et un produit lié aux trois. Renvoie l'id du produit. */
export async function seed(ds: DataSource): Promise<number> {
  // TODO
  throw new Error("TODO");
}

export async function findWithoutRelations(ds: DataSource, id: number): Promise<Product | null> {
  // TODO : findOne sans relations
  throw new Error("TODO");
}

export async function findWithRelations(ds: DataSource, id: number): Promise<Product | null> {
  // TODO : findOne avec relations category et tags
  throw new Error("TODO");
}

async function main() {
  const ds = await createDataSource({ logging: true }).initialize();
  const id = await seed(ds);
  console.log("sans relations :", await findWithoutRelations(ds, id));
  console.log("avec relations :", await findWithRelations(ds, id));
  await ds.destroy();
}

if (require.main === module) void main();

// Dans quelle table se trouve la clé étrangère de la catégorie, et pourquoi :
// TODO
