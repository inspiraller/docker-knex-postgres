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
docker-compose down -v

print_success "Teardown complete"