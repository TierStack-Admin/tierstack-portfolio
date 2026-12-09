# TierStack Portfolio

Full-stack B2B digital engineering agency showcase, career portal, service intake system, blog, and admin dashboard built with Express, MongoDB/Mongoose, React 19, Vite, and Tailwind CSS.

## Monorepo Structure

```text
tierstack-portfolio/
├── back/                  # Express REST API & Mongoose models (ESM)
│   ├── config/            # Environment validation, DB connection, upload paths
│   ├── features/          # Vertical slices: auth, portfolio, career, contact, blog
│   ├── middlewares/       # Security (Helmet, CORS, rate limiters), auth, Multer uploads, errors
│   ├── uploads/           # Local static storage served at /uploads
│   ├── index.js           # Express server entry point
│   └── seed.js            # Initial database seeder
├── front/                 # React 19 + Vite + Tailwind CSS client
│   └── src/
│       ├── components/    # Shared UI primitives and layouts (MainLayout, AdminLayout)
│       ├── hooks/         # AuthContext & useAuth
│       ├── pages/         # Public pages & Admin portal
│       ├── services/      # Domain API modules
│       └── utils/         # Axios instance & getAssetUrl helper
└── package.json           # Root npm workspaces configuration
```

## Prerequisites & Local Setup

- **Node.js** v18+
- **MongoDB** running locally on port `27017`

1. **Install workspace dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   - `back/.env` (see `back/.env.example`):
     ```env
     PORT=5000
     MONGO_URI=mongodb://127.0.0.1:27017/tierstack_db
     JWT_SECRET=replace_with_a_strong_secret
     JWT_EXPIRES_IN=1d
     NODE_ENV=development
     CORS_ORIGIN=http://localhost:5173
     ```
   - `front/.env` (optional, defaults to local backend):
     ```env
     VITE_API_URL=http://localhost:5000/api/v1
     ```

3. **Seed initial data (creates default admin `admin@tierstack.com` / `Password123!`):**
   ```bash
   npm run seed --workspace=back
   ```

4. **Run development servers (`front` + `back`):**
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000/api/v1`
   - Health Check: `http://localhost:5000/health`
   - Static Uploads: `http://localhost:5000/uploads/<filename>`

5. **Production frontend build:**
   ```bash
   npm run build
   ```

## API Reference

All API routes are prefixed with `/api/v1`. Protected endpoints require `Authorization: Bearer <token>`.

- **Success Response:** `{ "success": true, "message": "...", "data": ... }`
- **Error Response:** `{ "success": false, "message": "..." }`

| Module | Base Path | Key Endpoints |
| --- | --- | --- |
| **Health** | `/health` | `GET /health` |
| **Auth** | `/api/v1/auth` | `POST /login` (public, rate-limited), `POST /register` (admin), `GET /me` (auth) |
| **Portfolio** | `/api/v1/portfolio` | `GET /` (hybrid), `GET /id/:id` (admin), `GET /:slug` (hybrid), `POST /`, `PUT /:id`, `DELETE /:id` (admin, multipart `coverImage`) |
| **Career** | `/api/v1/career` | `GET /`, `GET /:id` (hybrid), `POST /:id/apply` (public, multipart `resume`), `POST /`, `PUT /:id`, `DELETE /:id`, `GET /:id/applications`, `GET /applications`, `PATCH /applications/:appId/status`, `DELETE /applications/:appId` (admin) |
| **Contact** | `/api/v1/contact` | `POST /inquiries` (public), `POST /service-requests` (public, multipart `attachment`), `GET`/`PATCH /:id/status`/`DELETE` for `/inquiries` & `/service-requests` (admin) |
| **Blog** | `/api/v1/blog` | `GET /` (hybrid, `?category=`), `GET /id/:id` (admin), `GET /:slug` (hybrid), `POST /`, `PUT /:id`, `DELETE /:id` (admin, multipart `coverImage`) |
