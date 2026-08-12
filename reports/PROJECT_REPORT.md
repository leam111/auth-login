# Auth Login — Project Report

## 1. Project summary
This project is a full-stack authentication web app.
Users log in with email and password. If credentials are correct, they receive a JWT token and can open private pages (Home, Contact Us, How It Works).

## 2. Goals
- Build a clean Login page in React
- Protect private pages after login
- Create Express APIs for register/login
- Store users in PostgreSQL with Prisma
- Hash passwords with bcrypt
- Authenticate with JWT

## 3. Architecture (simple)
1. **Frontend (React)** — screens and forms
2. **Backend (Express)** — checks login and returns JWT
3. **Database (Neon PostgreSQL + Prisma)** — stores users

Analogy:
- Login page = door
- Backend = bouncer
- Database = guest list
- JWT token = wristband for private rooms

## 4. Login flow
1. User submits email + password on React Login page
2. Frontend sends `POST /api/auth/login` to backend
3. Backend finds user with Prisma
4. Backend checks password with bcrypt
5. If valid, backend creates JWT signed with `JWT_SECRET`
6. Frontend saves token in `localStorage`
7. User is redirected to `/home`
8. `ProtectedRoute` allows access only when token exists

Wrong password → API returns error → frontend shows message.

## 5. Main APIs
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login + get JWT |
| GET | `/api/me` | Protected test route (needs Bearer token) |

## 6. Frontend pages
- `/login` — login form
- `/home` — protected home + navbar
- `/contact` — protected contact page
- `/how-it-works` — protected explanation page

Navbar links: Home, Contact Us, How It Works + Log out

## 7. Security
- Passwords stored as bcrypt hashes (never plain text)
- JWT used after login
- Secrets kept in `.env` (not committed to Git)
- Frontend protection (`ProtectedRoute`) + backend JWT middleware

## 8. Tools used
- React + Vite
- React Router
- Node.js + Express
- Prisma + PostgreSQL (Neon)
- bcrypt
- jsonwebtoken (JWT)
- Postman (API testing)

## 9. How to run locally
### Backend
```bash
cd backend
cp .env.example .env
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

### Frontend
```bash
cd frontend/my-app
cp .env.example .env
npm install
npm run dev
```

Test user: `test@example.com` / `password123`

## 10. GitHub branch structure
- `main` — full project
- `frontend` — frontend only
- `backend` — backend only
- `reports` — this report / presentation notes

## 11. Demo script (presentation)
1. Show Login page
2. Try wrong password → show error
3. Login with test user → Home
4. Navigate with Navbar
5. Explain bcrypt + JWT + Prisma/Neon
6. Log out → private pages blocked again

## 12. Conclusion
The app demonstrates a real authentication flow across frontend, backend, and database, with protected routes and secure password handling.
