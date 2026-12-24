# Expense Tracker API - Development Runner
# This script starts PostgreSQL locally for development

# Check if PostgreSQL is installed
$pgResult = Get-Command psql -ErrorAction SilentlyContinue
if (-not $pgResult) {
    Write-Host "PostgreSQL client not found. Install with: choco install postgresql" -ForegroundColor Yellow
    Write-Host "Or use Docker:" -ForegroundColor Cyan
    Write-Host "  docker run --name expense-tracker-postgres -e POSTGRES_PASSWORD=12345 -p 5433:5432 -d postgres" -ForegroundColor Cyan
    exit 1
}

# Check if database exists, create if not
$checkDb = psql -U postgres -c "SELECT 1 FROM pg_database WHERE datname='expense_tracker';" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Creating database..." -ForegroundColor Cyan
    psql -U postgres -c "CREATE DATABASE expense_tracker;" 2>&1
    if ($LASTEXITCODE -ne 0) {
        # Try with password
        $env:PGPASSWORD = "12345"
        psql -U postgres -h localhost -c "CREATE DATABASE expense_tracker;" 2>&1
    }
}

# Set environment variables and start server
$env:DB_PORT = "5433"
$env:DB_PASSWORD = "12345"
$env:PORT = "3000"

Write-Host "Starting Expense Tracker API on port 3000..." -ForegroundColor Green
Write-Host "Database: expense_tracker on port 5433" -ForegroundColor Cyan

npm run start:dev