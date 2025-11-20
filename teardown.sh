#!/bin/bash

RED='\033[0;31m'
GREEN='\033[0;32m'
print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}
print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

echo "================================================================================="
echo "DB teardown"

echo "Stopping previous Docker DB and removing associated volume"
docker-compose down --timeout 0 --volumes

# docker network disconnect --force docker-knex-postgres_default [CONTAINER_NAME_OR_ID]

print_success "Teardown complete"