#!/bin/bash

docker exec -i postgres psql -U strapi -d strapi -t -A -F'|' -c "select * from strapi_users"