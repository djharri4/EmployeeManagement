# Quick Start Guide

## Prerequisites Check

Make sure you have:
- **Node.js 18+** installed (`node --version`)
- **Java 17+** installed (`java -version`)
- **Maven 3.8+** installed (`mvn --version`) OR we'll use the wrapper

## Step 1: Install Frontend Dependencies

```bash
npm install
```

## Step 2: Start the Backend

### Option A: Using Maven (if installed)
```bash
cd backend
mvn spring-boot:run
```

### Option B: Using Maven Wrapper (recommended)
If you don't have Maven installed, you can download the wrapper or use Maven directly.

On Windows with Maven installed:
```bash
cd backend
mvnw.cmd spring-boot:run
```

On Mac/Linux:
```bash
cd backend
./mvnw spring-boot:run
```

**Note:** If the wrapper doesn't exist, you can:
1. Install Maven from https://maven.apache.org/download.cgi
2. Or I can help you set up the Maven wrapper

The backend will start on **http://localhost:8080**

## Step 3: Start the Frontend

In a new terminal (keep backend running):

```bash
npm run dev
```

The frontend will start on **http://localhost:3000**

## Step 4: Login

Open http://localhost:3000 in your browser and login with:
- **Email:** `admin@test.com`
- **Password:** `password123`

## Troubleshooting

### Backend won't start?
- Make sure Java 17+ is installed
- Check if port 8080 is available
- Look for errors in the console

### Frontend won't start?
- Make sure you ran `npm install` first
- Check if port 3000 is available

### Can't connect to backend?
- Make sure backend is running on port 8080
- Check the proxy configuration in `vite.config.ts`

