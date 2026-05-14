# Peg 80 — Contributions Form

A small server that collects family contributions for Peggie's 80th birthday book.

## Local test

```bash
npm install
ADMIN_SECRET=peg80admin npm start
# open http://localhost:3000/kids   (or /jim, /sisters, /grandkids)
# admin at http://localhost:3000/admin?key=peg80admin
```

## Deploy to Railway

1. Make a new GitHub repo and push this `contributions-form` folder to it.
2. Go to https://railway.app, log in, click **New Project → Deploy from GitHub repo**, point at the repo.
3. Railway will detect the Dockerfile and start building automatically.
4. In **Variables**, add `ADMIN_SECRET` = something only you know (e.g. `peg80-tony`).
5. In **Settings → Volumes**, attach a volume mounted at `/data` — this is where SQLite + uploads persist.
6. In **Settings → Networking**, click **Generate domain**. You'll get e.g. `peg80-form-production.up.railway.app`.
7. Done. Email these four links:
   - `https://YOUR-DOMAIN/jim`
   - `https://YOUR-DOMAIN/sisters`
   - `https://YOUR-DOMAIN/kids`
   - `https://YOUR-DOMAIN/grandkids`
8. Check submissions: `https://YOUR-DOMAIN/admin?key=YOUR_ADMIN_SECRET`

## Edit the questions

Open `questions.js`, swap in your finalized prompts, commit & push — Railway redeploys in a couple of minutes.

## Stack
- Node 20, Express
- SQLite via `better-sqlite3` (no external DB needed)
- Multer for file uploads (photos + voice notes)
- Mobile-first vanilla HTML/CSS/JS — works on any phone

## Data
- Text answers + metadata: `/data/submissions.db` (SQLite)
- Uploaded files (photos, voice notes): `/data/uploads/`
- Mount a Railway volume at `/data` and your submissions persist across deploys.

## Admin
- `/admin?key=YOUR_ADMIN_SECRET` — view all submissions, listen to voice notes, view + download photos, export everything as JSON
