# Auth Login App

Full-stack authentication project (React + Express + PostgreSQL/Prisma + JWT).

## Repository branches

| Branch | What it contains |
|--------|------------------|
| `main` | Full project (frontend + backend + docs) |
| `frontend` | Frontend only (`frontend/`) |
| `backend` | Backend only (`backend/`) |
| `reports` | Project report / presentation notes |

Repo: https://github.com/leam111/auth-login

## How to run (from `main`)

### 1) Backend
```bash
cd backend
cp .env.example .env
# edit .env with your Neon DATABASE_URL, DIRECT_URL, JWT_SECRET
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```
Backend: http://localhost:5000

### 2) Frontend
```bash
cd frontend/my-app
cp .env.example .env
npm install
npm run dev
```
Frontend: http://localhost:5173

### Test login
- Email: `test@example.com`
- Password: `password123`

## Tech stack
- Frontend: React (Vite) + React Router
- Backend: Node.js + Express
- Database: PostgreSQL (Neon) + Prisma
- Auth: bcrypt + JWT

## Security note
Real `.env` files are gitignored. Use `.env.example` as a template.
