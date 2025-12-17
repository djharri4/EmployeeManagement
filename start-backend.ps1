Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting Employee Management Backend" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "This will take 2-5 minutes on first run..." -ForegroundColor Yellow
Write-Host "(Maven wrapper downloads Maven + dependencies)" -ForegroundColor Yellow
Write-Host ""
Write-Host "Watch for: 'Started EmployeeManagementApplication'" -ForegroundColor Green
Write-Host "That means the backend is ready!" -ForegroundColor Green
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location backend
.\mvnw.cmd spring-boot:run

