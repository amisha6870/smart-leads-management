# Smart Leads — MERN Lead Management Dashboard

Full-stack lead management system built with **React (TypeScript)**, **Node.js/Express (TypeScript)**, **MongoDB**, and **Tailwind CSS**.

## Features

- JWT authentication (register, login, protected routes, bcrypt password hashing)
- Lead CRUD with validation (Zod on API, client-side form validation)
- Advanced filters: status, source, search (name/email), date, sort (latest/oldest) — combinable
- Backend pagination (**10 records per page**, `skip`/`limit` + metadata)
- Debounced search on the dashboard
- CSV export (respects active filters)
- Role-based access control: **Admin** vs **Sales** (delete + Users page = admin only)
- Dark / light theme toggle
- Docker Compose for MongoDB + API + web client

## Tech stack

| Layer    | Stack                                      |
|----------|--------------------------------------------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4 |
| Backend  | Node.js, Express 5, TypeScript, Mongoose     |
| Database | MongoDB                                    |
| Auth     | JWT, bcryptjs                              |

## Project structure

```
smart-leads-management/
├── client/          # React + Vite frontend
├── server/          # Express API
├── docker-compose.yml
├── docs/API.md      # REST API reference
└── README.md
```

## Prerequisites

- Node.js 20+
- MongoDB 6+ (local or Docker)
- npm

## Quick start (local)

### 1. Backend

```bash
cd server
cp .env.example .env
# Edit .env — set MONGODB_URI and JWT_SECRET
npm install
npm run dev
```

API runs at `http://localhost:5000`.

### 2. Frontend

```bash
cd client
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api
# VITE_USE_MOCK=false
npm install
npm run dev
```

App runs at `http://localhost:5173`.

### 3. Create users

- Register at `/register` (default role: **sales**).
- For an **admin** account, either:
  - Set `ALLOW_ADMIN_REGISTRATION=true` in `server/.env` and register with `"role": "admin"` in the API body, or
  - Update the user document in MongoDB: `{ role: "admin" }`.

**Mock mode** (offline demo): set `VITE_USE_MOCK=true` in `client/.env` — no server required; login with any email/password (use `admin@...` for admin role in mock).

## Docker

```bash
docker compose up --build
```

| Service | URL                    |
|---------|------------------------|
| Web     | http://localhost:8080  |
| API     | http://localhost:5000  |
| MongoDB | localhost:27017        |

## API documentation

See [docs/API.md](./docs/API.md).

## Environment variables

### Server (`server/.env`)

| Variable                   | Description                          |
|----------------------------|--------------------------------------|
| `PORT`                     | API port (default `5000`)            |
| `MONGODB_URI`              | MongoDB connection string            |
| `JWT_SECRET`               | Secret for signing tokens            |
| `JWT_EXPIRES_IN`           | Token expiry (e.g. `7d`)             |
| `CLIENT_URL`               | CORS origin (e.g. `http://localhost:5173`) |
| `ALLOW_ADMIN_REGISTRATION` | `true` to allow admin role on register |

### Client (`client/.env`)

| Variable         | Description                                |
|------------------|--------------------------------------------|
| `VITE_API_URL`   | API base URL including `/api`              |
| `VITE_USE_MOCK`  | `true` = browser-only demo data            |

## Scripts

| Location | Command        | Purpose              |
|----------|----------------|----------------------|
| `server` | `npm run dev`  | API with hot reload  |
| `server` | `npm run build`| Compile TypeScript   |
| `client` | `npm run dev`  | Vite dev server      |
| `client` | `npm run build`| Production build     |

## Submission checklist

- [x] TypeScript on frontend and backend
- [x] JWT auth + protected routes
- [x] Lead CRUD + single-lead view (API fetch)
- [x] Filters, search, sort, pagination (10/page)
- [x] Debounced search + CSV export
- [x] RBAC (admin / sales)
- [x] Docker setup
- [x] README + `.env.example` + API docs
- [ ] Deployment URL (add when hosted)
- [ ] GitHub repository URL (add your link)

## License

ISC
