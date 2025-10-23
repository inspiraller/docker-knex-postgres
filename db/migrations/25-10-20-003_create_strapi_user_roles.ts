import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('strapi_users_roles', (table) => {
    table.integer('user_id').unsigned().notNullable().references('id').inTable('strapi_users').onDelete('CASCADE');
    table.integer('role_id').unsigned().notNullable().references('id').inTable('strapi_roles').onDelete('CASCADE');
    table.primary(['user_id', 'role_id']);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('strapi_users_roles');
}
