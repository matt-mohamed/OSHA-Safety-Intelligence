// pg_trgm enables fuzzy text matching, used later for company name search and matching.

/**
 * @param {import('knex').Knex} knex
 */
export async function up(knex) {
  await knex.raw('CREATE EXTENSION IF NOT EXISTS pg_trgm');
}

/**
 * @param {import('knex').Knex} knex
 */
export async function down(knex) {
  await knex.raw('DROP EXTENSION IF EXISTS pg_trgm');
}
