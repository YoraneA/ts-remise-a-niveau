import "reflect-metadata";
import { join } from "node:path";
import { DataSource, DataSourceOptions } from "typeorm";
import { Task } from "./tasks/task.entity";

// Fourni. Utilisé par l'application (TypeOrmModule.forRoot) et par la CLI TypeORM (pnpm migration:run).
export const dataSourceOptions: DataSourceOptions = {
  type: "better-sqlite3",
  database: process.env.DB_PATH ?? join(__dirname, "..", "data", "app.sqlite"),
  entities: [Task],
  migrations: [join(__dirname, "tasks", "migrations", "*.{ts,js}")],
  synchronize: false, // le schéma est géré par les migrations
  logging: ["query", "error"],
};

export default new DataSource(dataSourceOptions);
