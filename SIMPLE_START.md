# 🚀 Simple Backend Startup Guide

## The Problem
The backend isn't starting because Maven wrapper needs to download Maven and all dependencies on first run (this takes 2-5 minutes).

## Simple Solution - 3 Steps:

### Step 1: Open a Terminal in the `backend` folder
Navigate to: `C:\Users\Devonte\EmployeeManagement\backend`

### Step 2: Run this command:
```powershell
.\mvnw.cmd spring-boot:run
```

### Step 3: Wait and Watch
You'll see:
1. **First:** "Downloading Maven..." (takes 1-2 minutes)
2. **Then:** "Downloading dependencies..." (takes 2-3 minutes) 
3. **Finally:** "Started EmployeeManagementApplication" ← **This means it's ready!**

## Quick Check Script
I created a status checker. Run this in a new terminal:
```powershell
cd backend
.\check-status.ps1
```

## Alternative: Use the Batch File
Double-click: `backend\start.bat`

This will show you all the output so you can see what's happening.

## Expected Timeline:
- **First run:** 3-5 minutes (downloading everything)
- **Later runs:** 30-60 seconds (using cached files)

## Once You See "Started EmployeeManagementApplication":
✅ Backend is ready at http://localhost:8080
✅ Frontend can connect
✅ You can login at http://localhost:3000

