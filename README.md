# Restaurant Supplier / Vendor Market Survey Form

MERN stack app: React (Vite) frontend, Node/Express backend, MongoDB via Mongoose.

## Structure

```
frontend/   React frontend (Vite)
backend/    Express API + MongoDB models
```

## Setup

### 1. Backend

```
cd backend
npm install
copy .env.example .env    # then edit MONGO_URI if needed
npm run dev
```

Runs on http://localhost:5000. Requires a running MongoDB instance (local or Atlas) at the `MONGO_URI` in `.env`.

### 2. Frontend

```
cd frontend
npm install
copy .env.example .env    # optional, defaults to http://localhost:5000/api
npm run dev
```

Runs on http://localhost:5173.

## API

- `POST /api/surveys` — submit a survey response
- `GET /api/surveys` — list all responses
- `GET /api/surveys/:id` — get one response
- `GET /api/health` — health check
