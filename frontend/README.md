
# Exam App Frontend (React + Vite)

## Setup
```bash
cd frontend
npm install
npm run dev
```
Default API: `http://localhost:5000/api` (set `VITE_API_URL` in `.env` to override).

Pages:
- `/register`, `/login`, `/exam`, `/result`

Features:
- JWT stored in `localStorage`.
- Protected routes for `/exam` and `/result`.
- 30-min timer with auto-submit.
