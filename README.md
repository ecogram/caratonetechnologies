# Caratone Technologies — MERN Stack Website

Official website for **Caratone Technologies** (`caratonetechnologies.com`), built with the **MERN Stack** (MongoDB, Express.js, React + Vite + Tailwind CSS, Node.js).

## Project Structure

- `frontend/` — React + Vite + Tailwind CSS frontend (Home, App Details, Kosmico, About with NX-One location, Contact form, Privacy Policy)
- `backend/` — Node.js + Express + Mongoose backend API (`POST /api/enquiries`, `GET /api/health`)

## Getting Started

### 1. Backend (`backend/`)
```powershell
cd backend
npm install
# Update .env with your MongoDB Atlas/local URI and optional SMTP credentials
npm run dev
```

### 2. Frontend (`frontend/`)
```powershell
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.
