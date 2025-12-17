@echo off
echo ========================================
echo Starting Employee Management Backend
echo ========================================
echo.
echo This may take 2-5 minutes on first run...
echo (Downloading Maven and dependencies)
echo.
echo Watch for: "Started EmployeeManagementApplication"
echo.
echo ========================================
echo.

cd /d %~dp0
call mvnw.cmd spring-boot:run

pause

