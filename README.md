# Basic React App (Vite)

Minimal Vite + React starter.

Run locally (PowerShell):

```powershell
cd "c:\Users\eniya\OneDrive\Desktop\web_dev"
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## Backend (auth) — server/

I added a small Express + Mongoose backend in the `server/` folder that exposes authentication endpoints.

Quick setup:

1. Copy `server/.env.example` to `server/.env` and set `MONGO_URI` (for example `mongodb://127.0.0.1:27017/basic-react-app`) and a `JWT_SECRET`.
2. Start a MongoDB server (locally or Atlas) and connect to it using MongoDB Compass with the same `MONGO_URI`.
3. From PowerShell run:

```powershell
cd "c:\Users\eniya\OneDrive\Desktop\web_dev\server"
npm install
npm run dev
```

The backend runs on port 5000 by default and provides:
- POST `/api/auth/register` — body: { username, email, password }
- POST `/api/auth/login` — body: { email, password }

The frontend is configured to call `http://localhost:5000/api` for API requests (see `src/api.js`). If you run the server on a different host/port, update `src/api.js`.

Using MongoDB Compass
- Open MongoDB Compass and paste the `MONGO_URI` (from `.env`). Connect and you should see the `basic-react-app` database created after the first register request.

Notes:
- If you don't have MongoDB locally, you can use MongoDB Atlas and supply its connection string in `server/.env`.
- There are some audit warnings from npm about transitive/deprecated packages; these are commonly seen in many Node projects. Run `npm audit` and `npm audit fix` if you want to address them.
