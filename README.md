# Tiny Notes

Minimal notes app — Express (TypeScript) backend + Next.js frontend.

## Decisions / Notes
- **Validation:** I used `zod` both on backend and frontend for consistent validation rules.
- **Forms:** `react-hook-form` with `@hookform/resolvers/zod` for compact, performant form handling.
- **Styling:** Tailwind CSS for quick minimal styling.
- **API design:** Two endpoints: `POST /api/notes` to create, `GET /api/notes` to list.
- **Database:** MongoDB via Mongoose. Keep simple schema (title, body, createdAt).

## Run locally

### Backend
1. `cd backend`
2. `cp .env.example .env` and edit `MONGO_URI` if needed
3. `npm install`
4. `npm run dev`

Backend will run on `http://localhost:4000` by default.

### Frontend
1. `cd frontend`
2. `cp .env.local.example .env.local` if you want to change API url
3. `npm install`
4. `npm run dev`

Open `http://localhost:3000`.

## Further improvements (not included)
- Add update/delete endpoints and UI.
- Add authentication.
- Add pagination and better error UI.
- Add tests.
