@echo off
echo Installing Maven wrapper...
echo.
echo If Maven is not installed, please:
echo 1. Download Maven from https://maven.apache.org/download.cgi
echo 2. Extract and add to PATH
echo 3. Or install via: choco install maven
echo.
echo Attempting to run with Maven...
mvn spring-boot:run
if errorlevel 1 (
    echo.
    echo Maven not found. Please install Maven first.
    echo See instructions above or visit: https://maven.apache.org/install.html
    pause
)

