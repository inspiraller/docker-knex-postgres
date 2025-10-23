import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('strapi_users', (table) => {
    table.increments('id').primary();
    table.string('username').notNullable().unique();
    table.string('email').notNullable().unique();
    table.string('provider').defaultTo('local');
    table.string('password').notNullable();
    table.string('resetPasswordToken');
    table.boolean('confirmed').defaultTo(false);
    table.boolean('blocked').defaultTo(false);
    table.timestamps(true, true);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('strapi_users');
}
