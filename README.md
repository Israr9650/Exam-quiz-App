
# LeadMasters Exam Module (MERN) – Student Side

## 1) Clone & Run
```bash
# backend
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev

# frontend (new terminal)
cd ../frontend
npm install
npm run dev
```

- Backend: http://localhost:5000
- Frontend: http://localhost:5173

## 2) API Testing (Postman)
- Import `backend/postman_collection.json`
- Register -> Login -> Copy token into collection variable `token`
- Hit `Start Exam` -> `Submit Exam`

## 3) What’s Implemented
- JWT auth (register/login)
- Start Exam -> randomized questions from DB
- MCQ UI with Next/Prev
- 30-min countdown with auto-submit
- Submit -> server-side scoring
- Result page

## 4) Project Structure
See `backend/` and `frontend/` directories for organized code with controllers/routes/models.

## 5) Notes
- This is student-side only per scope.
- Add more questions by editing `backend/seed.js` and running `npm run seed` again.
- For deployment, set proper `MONGO_URI`, `JWT_SECRET`, and `VITE_API_URL`.
