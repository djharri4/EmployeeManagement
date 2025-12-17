# How to Run the Application

## ✅ You're Ready! Here's how to start:

### Step 1: Start the Backend

**You need Maven installed first.** Choose one:

#### Option A: Install Maven (Recommended)
1. Download Maven: https://maven.apache.org/download.cgi
2. Extract and add to your PATH
3. Or use a package manager:
   - **Chocolatey:** `choco install maven`
   - **Scoop:** `scoop install maven`

Then run:
```bash
cd backend
mvn spring-boot:run
```

#### Option B: Quick Maven Install (Windows)
If you have Chocolatey:
```powershell
choco install maven
```

Then:
```bash
cd backend
mvn spring-boot:run
```

### Step 2: Start the Frontend

Open a **new terminal** (keep backend running) and run:

```bash
npm run dev
```

### Step 3: Open the App

1. Open browser to: **http://localhost:3000**
2. Login with:
   - Email: `admin@test.com`
   - Password: `password123`

## Quick Commands Summary

```bash
# Terminal 1 - Backend
cd backend
mvn spring-boot:run

# Terminal 2 - Frontend  
npm run dev
```

## Troubleshooting

**Backend won't start?**
- Make sure Maven is installed: `mvn --version`
- Make sure Java is installed: `java -version` ✅ (You have Java 24)
- Check if port 8080 is free

**Frontend won't start?**
- Make sure you ran `npm install` ✅ (Already done!)
- Check if port 3000 is free

**Can't connect?**
- Make sure backend is running on port 8080
- Check console for errors

