import {DataSource} from "typeorm";
import {createDataSource} from "./data-source";
import {Product} from "./entities/product.entity";
import {Category} from "./entities/category.entity";
import {Tag} from "./entities/tag.entity";

/** Insère une catégorie, deux tags et un produit lié aux trois. Renvoie l'id du produit. */
export async function seed(ds: DataSource): Promise<number> {
  // TODO
  const em = ds.createEntityManager();

  const category = await em.save(
    em.create(Category, { name: "category1" })
  );

  const tags = await em.save(
    em.create(Tag, [
      { name: "tag1" },
      { name: "tag2" },
    ])
  );

  const product = await em.save(
    em.create(Product, {
      name: "My Super Product !",
      price: 99.99,
      category,
      tags,
    })
  );

  return product.id;
}

export async function findWithoutRelations(ds: DataSource, id: number): Promise<Product | null> {
  // TODO : findOne sans relations
  return ds.createEntityManager()
    .getRepository(Product)
    .findOneBy({ id });
}

export async function findWithRelations(ds: DataSource, id: number): Promise<Product | null> {
  // TODO : findOne avec relations category et tags
  return ds.createEntityManager()
    .getRepository(Product)
    .findOne({
      where: { id },
      relations: { category: true, tags: true },
    });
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
// La clé étrangère de la catégorie se trouve dans Product car elle permet
// de savoir à quelle catégorie un ou plusieurs produit est lié
