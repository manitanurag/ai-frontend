# Run Frontend Development Server
Write-Host "Starting AI Interview Prep Frontend..." -ForegroundColor Cyan
Write-Host ""

# Check if node_modules exists
if (-Not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host ""
}

# Start dev server
Write-Host "Starting development server on port 5173..." -ForegroundColor Green
npm run dev
