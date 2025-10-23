import type { Knex } from 'knex';
import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';

const myEnv = dotenv.config({ path: '.env' });
dotenvExpand.expand(myEnv);

const { POSTGRES_HOST, POSTGRES_PORT, POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DATABASE} = process.env

if (!POSTGRES_HOST || !POSTGRES_PORT || !POSTGRES_USER || !POSTGRES_PASSWORD || !POSTGRES_DATABASE) {
  console.log('missing env var');
  throw new Error('missing env var')
}

const config: { [key: string]: Knex.Config } = {
  development: {
    client: 'pg',
    connection: {
      host: POSTGRES_HOST,
      port: Number(POSTGRES_PORT),
      user: POSTGRES_USER,
      password: POSTGRES_PASSWORD,
      database: POSTGRES_DATABASE,
    },
    // archive. use setup.sql - more readable! (sql injection on setup not a risk)
    // migrations: {
    //   directory: './migrations',
    // },
    seeds: {
      directory: './db/seeds',
    },
  },
};

export default config;
