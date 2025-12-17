# Employee Management Service - Setup Guide

## Prerequisites

- Node.js 18+ and npm
- Java 17+
- Maven 3.8+

## Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The frontend will be available at http://localhost:3000

## Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Build and run the Spring Boot application:
```bash
./mvnw spring-boot:run
```

Or on Windows:
```bash
mvnw.cmd spring-boot:run
```

The backend will be available at http://localhost:8080

## Default Test Account

A default admin user is pre-configured for testing:
- Email: `admin@test.com`
- Password: `password123`

## Project Structure

```
.
├── src/                    # Frontend React app
│   ├── components/         # Reusable components
│   ├── pages/             # Page components
│   ├── store/             # Zustand state management
│   ├── services/          # API services
│   ├── types/             # TypeScript types
│   └── utils/             # Utilities
├── backend/               # Spring Boot backend
│   ├── src/main/java/     # Java source code
│   └── src/main/resources # Configuration files
└── README.md
```

## Features Implemented

✅ Authentication (JWT-based)
✅ Organization Management
✅ Employee CRUD Operations
✅ Benefits Management
✅ Pay Preview and Processing
✅ Pay History
✅ Role-Based Access Control (RBAC)
✅ Security (CORS, JWT, Password Hashing)
✅ Modern UI with Tailwind CSS

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Organization
- `GET /api/org` - Get organization
- `POST /api/org` - Create organization
- `PUT /api/org` - Update organization

### Employees
- `GET /api/employees?orgId={id}` - List employees
- `GET /api/employees/{id}` - Get employee
- `POST /api/employees` - Create employee
- `PUT /api/employees/{id}` - Update employee
- `DELETE /api/employees/{id}` - Delete employee

### Benefits
- `GET /api/benefits?orgId={id}` - List benefit plans
- `GET /api/benefits/{id}` - Get benefit plan
- `POST /api/benefits` - Create benefit plan
- `PUT /api/benefits/{id}` - Update benefit plan
- `DELETE /api/benefits/{id}` - Delete benefit plan

### Pay
- `POST /api/pay/preview` - Preview payroll
- `POST /api/pay/mark-paid` - Mark payroll as paid
- `GET /api/pay/history?orgId={id}&employeeId={id}` - Get pay history

## Security Notes

- JWT tokens are stored in localStorage (for v1)
- Passwords are hashed with BCrypt
- CORS is configured for localhost:3000
- All endpoints except `/api/auth/**` require authentication
- Organization-scoped access control is enforced

## Next Steps

For production deployment:
1. Replace in-memory storage with a database (PostgreSQL recommended)
2. Implement refresh token strategy
3. Add rate limiting
4. Enable HTTPS
5. Add comprehensive audit logging
6. Implement file-based or database persistence

