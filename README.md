# The Visarg Galaxy

**Where Visual Craftsmanship Meets Intelligent Engineering.**

A full-stack MERN + TypeScript web platform for **The Visarg Galaxy**—a multidisciplinary creative design and technology studio uniting brand identity, digital experiences, full-stack software engineering, and generative AI.

---

## Technology Stack

### Frontend (`client/`)
- **React 18** + **TypeScript** (strict mode)
- **Vite** for fast bundling & code splitting
- **React Router v6** for multi-page & section navigation
- **Tailwind CSS** + custom CSS design tokens (`client/src/styles/tokens.css`)
- **Framer Motion** for scroll reveals, staggered typography, magnetic CTAs, and reduced-motion support
- **React Hook Form** + **Zod** for accessible client-side form validation
- **Lucide React** for iconography

### Backend (`server/`)
- **Node.js** + **Express.js** + **TypeScript**
- **MongoDB** + **Mongoose** for project inquiry persistence
- **Zod** for strict request payload & environment validation
- **Helmet**, **CORS**, and **express-rate-limit** for API security and spam protection

---

## Folder Structure

```text
The_VisarG/
├── client/
│   ├── public/
│   │   ├── assets/visarg-logo.jpg       # Official Visarg Galaxy logo
│   │   ├── favicon/visarg-icon.jpg      # Favicon asset
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   └── src/
│       ├── components/
│       │   ├── animations/              # Reveal, MagneticButton, CustomCursor, ScrollProgress, CosmicParticles
│       │   ├── common/                  # VisargLogo, SectionHeader, ProjectVisual
│       │   ├── layout/                  # MainLayout, Footer
│       │   ├── navigation/              # Navbar (responsive + scroll transition)
│       │   └── sections/                # Hero, StudioIntro, Services, Portfolio, Philosophy, Process, AiInnovation, Insights, Contact
│       ├── data/                        # Structured services, demo projects, process stages, demo insights
│       ├── hooks/                       # usePageMeta
│       ├── lib/                         # STUDIO_CONFIG env wrapper
│       ├── pages/                       # Home, About, Services, Portfolio, ProjectDetails, Insights, ArticleDetails, Contact, Legal
│       ├── services/                    # inquiryApi.ts
│       ├── styles/                      # tokens.css
│       └── types/                       # Shared TypeScript interfaces
├── server/
│   └── src/
│       ├── config/                      # env.ts, database.ts
│       ├── controllers/                 # inquiry.controller.ts
│       ├── middleware/                  # error.middleware.ts, rateLimit.middleware.ts
│       ├── models/                      # Inquiry.ts
│       ├── routes/                      # inquiry.routes.ts
│       ├── schemas/                     # inquiry.schema.ts
│       ├── services/                    # inquiry.service.ts
│       ├── tests/                       # inquiry.test.ts
│       ├── utils/                       # ApiError.ts
│       ├── app.ts
│       └── server.ts
├── .env.example
├── package.json
└── README.md
```

---

## Installation

1. **Install dependencies** across root, server, and client:
   ```bash
   npm install
   npm --prefix server install
   npm --prefix client install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env` at the repository root (and/or inside `server/.env` and `client/.env`):
   ```bash
   cp .env.example .env
   ```

---

## Environment Variables

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NODE_ENV` | Runtime environment (`development` / `production`) | `development` |
| `PORT` | Express API port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/visarg_galaxy` |
| `CORS_ORIGIN` | Allowed frontend origin(s), comma-separated | `http://localhost:5173` |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window in milliseconds | `900000` (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | Max inquiry submissions per IP per window | `20` |
| `VITE_API_BASE_URL` | Frontend API base URL | `http://localhost:5000/api` |
| `VITE_CONTACT_EMAIL` | Public studio contact email | `hello@thevisarggalaxy.example` |
| `VITE_SITE_URL` | Canonical site URL | `https://thevisarggalaxy.example` |

---

## Local Development

Run both the Express API and Vite dev server concurrently:
```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

---

## MongoDB Configuration

Ensure MongoDB is running locally (`mongodb://localhost:27017/visarg_galaxy`) or set `MONGODB_URI` to a MongoDB Atlas connection string in `.env`.

If MongoDB is disconnected, `/api/health` reports `"database": "disconnected"` and `POST /api/inquiries` returns HTTP `503` rather than faking submission success.

---

## API Documentation

### `GET /api/health`
Returns service operational status and MongoDB connection state.

### `POST /api/inquiries`
Validates and stores a project inquiry in MongoDB.

**Request Body:**
```json
{
  "fullName": "Aarav Sharma",
  "email": "aarav@example.com",
  "company": "Orbit Labs",
  "serviceRequired": "Generative AI & Agentic Solutions",
  "budget": "$15,000 – $35,000",
  "timeline": "1–2 Months",
  "description": "Detailed overview of project goals and requirements...",
  "website": ""
}
```

- `website` is a honeypot field for spam protection and must remain empty.
- Returns `201 Created` with `{ success: true, message, data: { referenceId, submittedAt } }`.
- Returns `400 Bad Request` on validation failure.
- Returns `429 Too Many Requests` when rate limits are exceeded.

---

## Quality Checks & Production Build

```bash
# TypeScript typecheck (server + client)
npm run typecheck

# ESLint check (server + client)
npm run lint

# Server API & validation tests
npm run test:server

# Production build (server + client)
npm run build
```

---

## Deployment Instructions (Render + Vercel)

### 1. Deploy Backend (`server/`) on Render
1. Push your repository to GitHub.
2. In Render, create a **New Web Service** (or use **Blueprint** with the included `render.yaml`):
   - **Root Directory**: `server`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start`
   - **Health Check Path**: `/api/health`
3. Add these **Environment Variables** in Render:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = your MongoDB Atlas connection string
   - `CORS_ORIGIN` = your Vercel URL (e.g. `https://the-visarg-galaxy.vercel.app`)
   - `ADMIN_USER_ID` = your management user ID
   - `ADMIN_PASSWORD` = your management password
   - `JWT_SECRET` = a long random secret string
4. Copy your Render URL (e.g. `https://the-visarg-galaxy-api.onrender.com`).

### 2. Deploy Frontend (`client/`) on Vercel
1. In Vercel, import the same GitHub repository:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - (`client/vercel.json` is already included for React Router SPA rewrites.)
2. Add these **Environment Variables** in Vercel:
   - `VITE_API_BASE_URL` = `https://<your-render-service>.onrender.com/api`
   - `VITE_CONTACT_EMAIL` = your studio email
   - `VITE_SITE_URL` = your Vercel domain
3. Deploy, then verify `CORS_ORIGIN` on Render matches your live Vercel domain.
