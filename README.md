# Kartik Saini Portfolio

Custom full-stack portfolio site inspired by the reference layout/UX (custom-built, **no Gamma branding**).  
Content is editable locally and stored in MongoDB (with JSON seed support).

## Tech
- **Frontend**: React (Vite) + Tailwind CSS + Framer Motion
- **Backend**: Node.js + Express + MongoDB (Mongoose) + MVC structure

---

## Project Structure
```
frontend/
backend/
  config/
  controllers/
  models/
  routes/
```

---

## Prerequisites
- Node.js 18+ (recommended)
- MongoDB (local or Atlas)

---

## Setup (Local)

Use **PowerShell** on Windows (avoid `&&`; use separate commands or `;`).

### 1) Backend
```powershell
cd backend
npm install
Copy-Item env.example .env
```

Edit `backend/.env`:
- `MONGODB_URI` to your Mongo connection string
- `ADMIN_TOKEN` (used for admin write endpoints)

Seed sample page content (run from **backend** folder):
```powershell
cd backend
npm run seed
```

Start backend:
```powershell
npm run dev
```

Backend runs on `http://localhost:5000`

### 2) Frontend
```powershell
cd ..\frontend
npm install
Copy-Item env.example .env
npm run dev
```

Frontend runs on `http://localhost:5173`

---

## API (Backend)

### Public
- `GET /api/content` — fetch page content
- `POST /api/contact` — submit contact form

### Admin (requires `x-admin-token: <ADMIN_TOKEN>`)
- `PUT /api/content` — replace/update page content
- `GET /api/contact` — list submissions (basic admin)

---

## Deployment

### Frontend (Vercel/Netlify)
- Set env `VITE_API_BASE_URL` to your backend URL
- Build command: `npm run build`
- Output: `dist/`

### Backend (Render/Railway/Fly/VM)
- Set env vars from `.env.example`
- Run command: `npm start`

---

## Notes
- All copy/images/icons are copyright-safe (SVG icons, gradients, and local placeholder assets).
- Project name is **kartik_Saini_Portfolio** in UI and seed content.

