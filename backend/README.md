
# Exam App Backend (Express + MongoDB)

## Setup
1. Copy `.env.example` to `.env` and update values if needed.
2. Install deps and run:
```bash
cd backend
npm install
npm run seed   # seeds sample questions
npm run dev    # or npm start
```
API base: `http://localhost:5000/api`

## Routes
- `POST /api/auth/register` {name, email, password}
- `POST /api/auth/login` {email, password}
- `GET /api/exam/start` (Auth: Bearer token) optional `?size=10`
- `POST /api/exam/submit` (Auth) body: `{ answers: [{questionId, selectedIndex}] }`
