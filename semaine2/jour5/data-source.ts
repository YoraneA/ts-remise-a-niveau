import "reflect-metadata";
import { DataSource, Logger } from "typeorm";
import { Category } from "./entities/category.entity";
import { Product } from "./entities/product.entity";
import { Tag } from "./entities/tag.entity";

// Fourni : une base SQLite en mémoire, recréée à chaque appel.
export function createDataSource(options: { logging?: boolean; logger?: Logger } = {}): DataSource {
  return new DataSource({
    type: "better-sqlite3",
    database: ":memory:",
    synchronize: true, // réservé aux exercices : jamais en production
    entities: [Category, Tag, Product],
    logging: options.logging ?? Boolean(options.logger),
    ...(options.logger ? { logger: options.logger } : {}),
  });
}
