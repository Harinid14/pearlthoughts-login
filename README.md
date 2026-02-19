# 🌟 PearlThoughts Login App

A beautiful authentication app with black & gold luxury design, built with React + Vite (frontend) and Node.js serverless functions (backend). Deployable on **Vercel** in minutes.

---

## 📁 Project Structure

```
pearlthoughts-login/
├── api/
│   └── index.js          ← Node.js serverless function (login + register)
├── client/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── AuthContext.jsx   ← localStorage session management
│   │   ├── AuthPage.jsx      ← Login / Register form
│   │   ├── Background.jsx    ← Animated gold particles
│   │   ├── Dashboard.jsx     ← Post-login dashboard
│   │   ├── Logo.jsx          ← PearlThoughts SVG logo
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── package.json
├── vercel.json
└── README.md
```

---

## 🚀 Local Development

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Run the frontend

```bash
npm run dev:client
# Opens at http://localhost:5173
```

> Note: The API uses Vercel serverless — for full local API testing, use `vercel dev` (see below).

---

## 🐙 GitHub Setup

```bash
git init
git add .
git commit -m "Initial commit: PearlThoughts login app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/pearlthoughts-login.git
git push -u origin main
```

---

## ▲ Vercel Deployment

### Option A — Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"New Project"** → Import your GitHub repo
3. Vercel will auto-detect settings from `vercel.json`
4. Click **Deploy** — done! ✅

### Option B — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## 🔐 Features

- **Register** — Create an account (stored in memory; swap with a DB for production)
- **Login** — Password hashed with SHA-256
- **Remember Me** — Session saved to `localStorage` for 7 days
- **Auto-restore** — Refreshing the page keeps you logged in
- **Logout** — Clears session instantly
- **Dashboard** — Shows user info, session time, active status

---

## 🎨 Design

- Black & gold luxury aesthetic matching PearlThoughts certificate
- Animated floating diamond particles
- Cinzel serif display font
- Smooth CSS animations and micro-interactions
- Fully responsive

---

## 🔧 Production Upgrade Tips

To make this production-ready, replace the in-memory `users` object in `api/index.js` with:
- **MongoDB Atlas** (free tier) — `npm install mongodb`
- **PlanetScale / Neon** for SQL
- **Firebase Auth** for managed auth

Add environment variables in Vercel dashboard under **Project → Settings → Environment Variables**.
