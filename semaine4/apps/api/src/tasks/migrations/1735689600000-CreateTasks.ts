import { MigrationInterface, QueryRunner } from "typeorm";

// TODO (jour 5) : créer la table "task" dans up(), la supprimer dans down().
// Les colonnes doivent correspondre à l'entité Task (noms et types).
export class CreateTasks1735689600000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    void queryRunner;
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    void queryRunner;
  }
}
