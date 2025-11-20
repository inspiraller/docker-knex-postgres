import 'dotenv/config'; // loads .env automatically
import { execSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

// make sure dist folder exists
mkdirSync('dist', { recursive: true });

// run pg_dump inside Docker
// Get all knex created schema
// execSync(
//   `docker run --rm --network bridge \
//   -e PGPASSWORD="${process.env.POSTGRES_PASSWORD}" \
//   postgres:16-alpine \
//   pg_dump -h host.docker.internal -U "${process.env.POSTGRES_USER}" -d "${process.env.POSTGRES_DATABASE}" --schema-only > dist/schema.sql`,
//   { stdio: 'inherit', shell: true }
// );


// Just get Create and Alter table
execSync(
    `docker run --rm --network bridge \
    -e PGPASSWORD="${process.env.POSTGRES_PASSWORD}" \
    postgres:16-alpine \
    pg_dump -h host.docker.internal -U "${process.env.POSTGRES_USER}" -d "${process.env.POSTGRES_DATABASE}" --schema-only \
    | grep -vE '(CREATE SEQUENCE|ALTER SEQUENCE|OWNER TO|nextval|SET DEFAULT nextval)' \
    > dist/schema.sql`,
    { stdio: 'inherit', shell: true }
);

console.log('Schema dumped to dist/schema.sql');
