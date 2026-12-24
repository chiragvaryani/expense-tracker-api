#!/bin/bash
# Expense Tracker API - Development Runner
# This script starts PostgreSQL locally for development

set -e

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo -e "\033[33mPostgreSQL client not found. Install with:\033[0m"
    echo -e "\033[36m  macOS: brew install postgresql\033[0m"
    echo -e "\033[36m  Ubuntu/Debian: sudo apt-get install postgresql\033[0m"
    echo -e "\033[36m  Windows (via chocolatey): choco install postgresql\033[0m"
    echo -e "\033[36m  Or use Docker:\033[0m"
    echo -e "\033[36m    docker run --name expense-tracker-postgres -e POSTGRES_PASSWORD=12345 -p 5433:5432 -d postgres\033[0m"
    exit 1
fi

# Wait for PostgreSQL to be ready
echo -e "\033[36mWaiting for PostgreSQL...\033[0m"
for i in {1..10}; do
    if psql -U postgres -c "SELECT 1" &>/dev/null; then
        break
    fi
    if [ $i -eq 10 ]; then
        echo -e "\033[31mPostgreSQL not responding\033[0m"
        exit 1
    fi
    sleep 1
done

# Check if database exists, create if not
if ! psql -U postgres -lqt 2>/dev/null | grep -qw expense_tracker; then
    echo -e "\033[36mCreating database...\033[0m"
    psql -U postgres -c "CREATE DATABASE expense_tracker;" 2>/dev/null || (PGPASSWORD=12345 psql -U postgres -h localhost -c "CREATE DATABASE expense_tracker;" 2>/dev/null) || true
fi

# Export environment variables and start server
export DB_PORT=5433
export DB_PASSWORD=12345
export PORT=3000

echo -e "\033[32mStarting Expense Tracker API on port 3000...\033[0m"
echo -e "\033[36mDatabase: expense_tracker on port 5433\033[0m"
echo ""

npm run start:dev