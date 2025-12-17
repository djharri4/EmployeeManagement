@echo off
echo ========================================
echo Starting Backend Server
echo ========================================
echo.
echo This takes 2-5 minutes on first run
echo (downloading Maven and dependencies)
echo.
echo Watch for: "Started EmployeeManagementApplication"
echo.
echo ========================================
echo.

cd backend
call mvnw.cmd spring-boot:run

pause

