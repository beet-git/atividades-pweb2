import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddAnexoUrlToTarefas1795651200000
  implements MigrationInterface
{
  name = 'AddAnexoUrlToTarefas1795651200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "tarefas" ADD "anexoUrl" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "tarefas" DROP COLUMN "anexoUrl"`,
    );
  }
}
