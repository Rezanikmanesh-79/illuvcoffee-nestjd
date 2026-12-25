### TypeORM Migration: Rename Column

**File path:** `src/migrations/CoffeeRefactor1798214334312.ts`

This migration renames the `name` column in the `coffee` table to `title`. It also provides a rollback operation to restore the original column name.

```ts
public async up(queryRunner: QueryRunner): Promise<void> {
  await queryRunner.query(
    `ALTER TABLE "coffee" RENAME COLUMN "name" TO "title"`,
  );
}

public async down(queryRunner: QueryRunner): Promise<void> {
  await queryRunner.query(
    `ALTER TABLE "coffee" RENAME COLUMN "title" TO "name"`,
  );
}

### Key Concepts

- `up()`: Applies the migration by renaming `name` to `title`.
- `down()`: Reverts the migration by renaming `title` back to `name`.
- `QueryRunner`: Executes SQL queries against the database.
- `ALTER TABLE`: Modifies an existing database table.
- `RENAME COLUMN`: Changes the name of an existing column.

**Important:** Renaming a column preserves its existing data. The migration changes the database schema without deleting the values stored in that column.