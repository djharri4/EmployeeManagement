# Quick Maven Installation Guide

## Option 1: Install Maven Manually (Recommended)

1. **Download Maven:**
   - Go to: https://maven.apache.org/download.cgi
   - Download: `apache-maven-3.9.x-bin.zip` (latest version)

2. **Extract and Setup:**
   - Extract to: `C:\Program Files\Apache\maven` (or any location)
   - Add to PATH:
     - Open System Properties → Environment Variables
     - Add `C:\Program Files\Apache\maven\bin` to PATH
     - Or run in PowerShell (as Admin):
       ```powershell
       [Environment]::SetEnvironmentVariable("Path", $env:Path + ";C:\Program Files\Apache\maven\bin", "Machine")
       ```

3. **Verify:**
   ```powershell
   mvn --version
   ```

## Option 2: Use Chocolatey (Requires Admin)

Run PowerShell **as Administrator**:
```powershell
choco install maven -y
```

## Option 3: Portable Maven (No Admin Required)

1. Download Maven zip
2. Extract to a folder (e.g., `C:\tools\maven`)
3. Use full path to run:
   ```powershell
   C:\tools\maven\bin\mvn.cmd spring-boot:run
   ```

## After Installing Maven

Run the backend:
```powershell
cd backend
mvn spring-boot:run
```

