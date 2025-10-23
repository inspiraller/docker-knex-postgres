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

echo "Starting Docker seed of db..."
docker-compose up --build --force-recreate -d

print_success "db setup complete"

echo "NOW: open your db manager of choice - pgAdmin etc.."