# Pharma Guard App

Project scaffold (React + Express + MongoDB).

Structure:

- `package.json`, `index.html`, `src/` — React client (Vite) at repo root.
- `server/` — Node/Express backend (auth, API) — keep server code here.

How to run locally (PowerShell):

```powershell
# install client deps
cd "C:\Users\eniya\OneDrive\Desktop\web_dev"
npm install
npm run dev

# open another terminal to start backend
cd "C:\Users\eniya\OneDrive\Desktop\web_dev\server"
npm install
npm run dev
```

MongoDB Compass:
- Use `server/.env.example` as a template to set `MONGO_URI`.
- Connect Compass to the same `MONGO_URI` and you will see the DB created when you register a user.

Git push:
- Repo already contains a `.git` directory. Commit and push as usual. If you need, I can run the commit and push for you (you may need to provide credentials or configure SSH key).

Next steps:
- Tell me which pages and styles you want and I'll add them under `src/pages/` and wire routing.
