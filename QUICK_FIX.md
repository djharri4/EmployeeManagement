# 🔧 Quick Fix - Why Port Isn't Listening

## The Issue
The backend **IS starting**, but it takes 2-5 minutes on first run because:
1. Maven wrapper downloads Maven itself (~50MB)
2. Then downloads all Spring Boot dependencies (~150MB)
3. Then compiles the code
4. Finally starts the server

## ✅ Simple Solution

### Option 1: Run the Simple Script (Easiest)
Just double-click or run:
```powershell
.\start-backend.ps1
```

This will show you all the output so you can see progress.

### Option 2: Manual Start
1. Open PowerShell in the project root
2. Run:
   ```powershell
   cd backend
   .\mvnw.cmd spring-boot:run
   ```

### What to Look For:
```
[INFO] Downloading from central: https://repo.maven.apache.org/...
[INFO] Building employee-management 1.0.0
[INFO] --- spring-boot-maven-plugin:3.2.0:run (default-cli) @ employee-management ---
...
Started EmployeeManagementApplication in X.XXX seconds
```

**When you see "Started EmployeeManagementApplication" - it's ready!**

## Check Status
Run this anytime to check if backend is up:
```powershell
cd backend
.\check-status.ps1
```

## Timeline:
- **First run:** 3-5 minutes ⏳
- **Later runs:** 30-60 seconds ⚡

## Why This Happens:
Maven wrapper is self-contained (no system install needed), but downloads everything on first use. This is normal and expected!

