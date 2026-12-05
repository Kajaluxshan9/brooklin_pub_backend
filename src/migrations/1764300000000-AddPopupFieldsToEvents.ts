import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddPopupFieldsToEvents1764300000000 implements MigrationInterface {
  name = 'AddPopupFieldsToEvents1764300000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "events" ADD COLUMN IF NOT EXISTS "showInPopup" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "events" ADD COLUMN IF NOT EXISTS "popupButtonText" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "events" DROP COLUMN "popupButtonText"`);
    await queryRunner.query(`ALTER TABLE "events" DROP COLUMN "showInPopup"`);
  }
}
