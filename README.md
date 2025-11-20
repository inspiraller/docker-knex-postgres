# Overview
This is a boilerplate example, combining technologies: Docker, bash, pnpm, knex to create a postgresql db. Using knex migrations and seed.
You can view the generated sql with: pnpm sqldump

# Pre-requisites
- docker desktop

# How to setup
- clone repo
- cd into repo

1. Install dependencies:
- pnpm i

2.  Create .env
- copy .env.example to .env
(Replace your .env as desired)
  - sh creat_password.sh POSTGRES_PASSWORD
  - uncomment line: POSTGRES_CONNECTION_STRING="postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD_ENCODED}@localhost:${POSTGRES_PORT}/${POSTGRES_DB}?sslmode=disable"

1. sh setup.sh

# How to teardown
- sh teardown.sh


# How to test?
- cd into repo
- pnpx test

# How to view sql setup
pnpm sqldump
- look in dist/schema.sql

# How to extract typescript interface from knex
