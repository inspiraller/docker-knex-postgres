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
echo "DB setup"

if ! docker info > /dev/null 2>&1; then
    print_error "Docker is not running. Please start Docker Desktop and try again."
    exit 1
fi


if [[ -z $POSTGRES_CONTAINER ]]; then
   print_error "Missing env POSTGRES_CONTAINER"
   exit 1
fi


echo "Starting Docker seed of db..."
# docker-compose up --build --force-recreate -d && docker compose run --rm -d seed
# Don't remove it with --rm. keep to see any debug errors

docker compose up -d --build --force-recreate postgres \
  && docker compose run --name "${POSTGRES_CONTAINER}_seed" seed

print_success "db setup complete"

# create types into dist folder
pnpm generate:types

print_success "Created dist/types.ts. Now copy them into your frontend"

echo "NOW: open your db manager of choice - pgAdmin etc.."