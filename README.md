# Danish P — Portfolio

A production-quality personal portfolio for Danish P, Python Full Stack Developer.
React + Vite + Tailwind + Framer Motion on the frontend, Express + MongoDB on the
backend, with a protected admin dashboard for contact-form submissions.

## 1. Requirements

- Node.js 18+
- npm 9+
- MongoDB running locally (`mongod`), or a connection string to any MongoDB instance

## 2. Project structure

```text
portfolio/
├── client/          React + Vite frontend
│   ├── src/
│   │   ├── components/   Navbar, Footer, buttons, cursor, background, theme toggle
│   │   ├── sections/     Hero, About, Experience, Projects, Skills, AI, Journey, Contact
│   │   ├── pages/        Home, ProjectDetail, NotFound, Admin/Login, Admin/Dashboard
│   │   ├── data/          Editable site copy (experience, skills, education, etc.)
│   │   ├── context/      Dark-mode context (persisted to localStorage)
│   │   ├── hooks/        useAuth, useScrollSpy, useReducedMotion
│   │   └── api/          Axios client
│   └── public/           favicon, Danish_P_Resume.pdf
│
├── server/          Express + MongoDB backend
│   ├── controllers/  auth, contact, projects
│   ├── models/       User, Contact, Project (Mongoose)
│   ├── routes/       /api/auth, /api/contact, /api/projects, /api/health
│   ├── middleware/   JWT auth guard, centralized error handler
│   ├── config/       MongoDB connection
│   └── seed/          Seeds the admin user + resume-sourced project data
│
└── package.json      Convenience scripts to install/run both halves
```

## 3. MongoDB local setup

Install MongoDB Community Server for your OS, then start it:

```bash
mongod --dbpath /path/to/your/data/dir
```

The backend expects it at `mongodb://127.0.0.1:27017/danish_portfolio` by default
(see `server/.env.example`). If MongoDB isn't running, the API still starts and
responds — routes that need the database return a clean `503` instead of crashing.

## 4. Environment variables

Copy the example files and fill in real values:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

`server/.env` — set a real `JWT_SECRET`, and an `ADMIN_EMAIL` / `ADMIN_PASSWORD`
for the one-time seed step below.

`client/.env` — `VITE_API_URL` should point at the backend (`http://localhost:5000/api`
in local dev).

## 5. Install & run

From the project root:

```bash
npm run install:all

# terminal 1 — backend (http://localhost:5000)
npm run dev:server

# terminal 2 — frontend (http://localhost:5173)
npm run dev:client
```

Or manually, per folder:

```bash
cd server && npm install && npm run dev
cd client && npm install && npm run dev
```

### Seed the database

Populates the admin user and the project list shown on the site:

```bash
npm run seed
```

Re-running it is safe — projects are upserted by slug, and the admin user is
only created if it doesn't already exist.

## 6. Building for production

```bash
cd client && npm run build   # outputs client/dist
cd server && npm start       # run the API with a process manager (pm2, systemd, etc.)
```

Serve `client/dist` from any static host (Vercel, Netlify, Render static site) and
point `VITE_API_URL` at your deployed API's `/api` base URL before building.

## 7. API endpoints

| Method | Route                 | Auth | Description                          |
|--------|------------------------|------|---------------------------------------|
| GET    | `/api/health`          | —    | Server + DB status                    |
| POST   | `/api/auth/login`      | —    | Admin login, returns a JWT            |
| GET    | `/api/auth/me`         | JWT  | Current admin profile                 |
| GET    | `/api/projects`        | —    | List projects (optional `?category=`) |
| GET    | `/api/projects/:id`    | —    | Single project by id or slug          |
| POST   | `/api/contact`         | —    | Submit the contact form (rate-limited)|
| GET    | `/api/contact`         | JWT  | List submissions (`?search=`, `?page=`)|
| DELETE | `/api/contact/:id`     | JWT  | Delete a submission                   |

## 8. Admin dashboard

Visit `/admin/login`, sign in with the credentials from your seed step, then
manage incoming contact-form submissions at `/admin` (search, view, delete).

## 9. Editing content

All resume-sourced copy lives in `client/src/data/` as plain JS objects/arrays —
edit those files to update experience, skills, education, or site text without
touching any component. Projects shown in the **Projects** section are served
from MongoDB (via `server/seed/projectsData.js` the first time you seed) so they
can be updated by editing the database directly, without a frontend deploy.

## 10. Notes

- Dark mode preference is saved to `localStorage` and respects the system
  preference on first visit.
- All animation respects `prefers-reduced-motion`; the custom cursor and
  parallax cursor-glow are automatically disabled for touch devices and
  reduced-motion users.
- The contact form is rate-limited (20 requests / 15 minutes per IP) at the
  API level to deter spam.
