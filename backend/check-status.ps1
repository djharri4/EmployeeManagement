Write-Host "Checking backend status..." -ForegroundColor Cyan
Write-Host ""

# Check if Java is running
$javaProcess = Get-Process -Name java -ErrorAction SilentlyContinue
if ($javaProcess) {
    Write-Host "✓ Java process is running (PID: $($javaProcess.Id))" -ForegroundColor Green
} else {
    Write-Host "✗ No Java process found" -ForegroundColor Red
    Write-Host "  → Backend is not running" -ForegroundColor Yellow
    exit
}

# Check if port 8080 is listening
$portCheck = Test-NetConnection -ComputerName localhost -Port 8080 -InformationLevel Quiet -WarningAction SilentlyContinue
if ($portCheck) {
    Write-Host "✓ Port 8080 is listening" -ForegroundColor Green
    Write-Host ""
    Write-Host "Testing API endpoint..." -ForegroundColor Cyan
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:8080/api/auth/login" -Method POST -Body '{"email":"test","password":"test"}' -ContentType "application/json" -ErrorAction Stop
        Write-Host "✓ Backend is responding! Status: $($response.StatusCode)" -ForegroundColor Green
    } catch {
        if ($_.Exception.Response.StatusCode.value__ -eq 400 -or $_.Exception.Response.StatusCode.value__ -eq 401) {
            Write-Host "✓ Backend is UP and responding! (Got expected validation error)" -ForegroundColor Green
        } else {
            Write-Host "⚠ Backend responded but with error: $($_.Exception.Message)" -ForegroundColor Yellow
        }
    }
} else {
    Write-Host "✗ Port 8080 is NOT listening yet" -ForegroundColor Red
    Write-Host ""
    Write-Host "Possible reasons:" -ForegroundColor Yellow
    Write-Host "  1. Backend is still starting (first run takes 2-5 minutes)" -ForegroundColor Yellow
    Write-Host "  2. Maven is downloading dependencies" -ForegroundColor Yellow
    Write-Host "  3. Application is compiling" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Check the backend window for progress..." -ForegroundColor Cyan
}

Write-Host ""

