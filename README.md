# Overview
This is a boilerplate example, combining technologies: Docker, bash, pnpm, knex to create a postgresql db.
It uses a setup.sql to create the tables (instead of migrations, for easier readability). 
There is an example_migrations/ folder to replace the setup.sql as desired (change the reference in compose.yaml to not use the setup.sql)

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

3. sh setup.sh

# How to teardown
- sh teardown.sh


# How to test?
- cd into repo
- pnpx test

