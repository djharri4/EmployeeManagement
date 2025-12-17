# Employee Management Service

A modern, full-stack Employee Management Service built with React + TypeScript (frontend) and Java Spring Boot (backend).

## Features

- **Organization Management**: Create and manage organization profiles with pay cycle settings
- **Employee Management**: Full CRUD operations with search, filter, and profile management
- **Benefits Management**: Create benefit plans and assign them to employees
- **Pay Management**: Preview pay calculations, track pay history, and mark payments
- **Security**: JWT authentication, RBAC, rate limiting, and comprehensive security measures

## Tech Stack

### Frontend
- React 18 + TypeScript
- Tailwind CSS
- Zustand (state management)
- React Hook Form + Zod (forms & validation)
- React Router
- Axios (HTTP client)
- Local Storage (v1 persistence)

### Backend
- Java Spring Boot
- Spring Security + JWT
- REST API
- In-memory storage (v1)

## Getting Started

### Frontend Setup

```bash
npm install
npm run dev
```

Frontend runs on http://localhost:3000

### Backend Setup

```bash
cd backend
./mvnw spring-boot:run
```

Backend runs on http://localhost:8080

## Project Structure

```
.
├── src/                    # Frontend source
│   ├── components/         # React components
│   ├── pages/             # Page components
│   ├── store/             # Zustand stores
│   ├── services/          # API services
│   ├── types/             # TypeScript types
│   ├── utils/             # Utilities
│   └── hooks/             # Custom hooks
├── backend/               # Spring Boot backend
│   ├── src/main/java/     # Java source
│   └── src/main/resources # Config files
└── README.md
```

## Security Features

- JWT-based authentication
- Role-based access control (RBAC)
- Rate limiting
- Input validation
- Secure headers
- Audit logging

## License

MIT

