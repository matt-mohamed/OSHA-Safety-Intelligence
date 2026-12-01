// Shared database connection. Import { db } wherever you need to query Postgres.
import knex from 'knex';
import config from '../../knexfile.js';

export const db = knex(config);
