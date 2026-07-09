<div align="center">

# 🚀 DevPilot AI

### Your Personal AI Engineering Manager

Analyze code, improve architecture, generate documentation, prepare for interviews, and accelerate your engineering career — all with AI.

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=next.js)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10-E0234E?logo=nestjs)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Redis](https://img.shields.io/badge/Redis-BullMQ-DC382D?logo=redis&logoColor=white)](https://docs.bullmq.io/)

</div>

<p align="center">
  <img src="docs/screenshots/landing.png" alt="DevPilot AI landing page" width="100%" />
</p>

---

## ✨ What is DevPilot AI?

DevPilot AI is a **production-grade SaaS platform** that acts as an AI engineering co-pilot for developers. It bundles six AI-powered tools behind one premium dashboard — the kind of product you'd expect from a funded Silicon Valley startup.

It's built as a **monorepo** with a beautifully animated **Next.js 15** frontend and a clean, scalable **NestJS** backend that routes work across **Gemini, GPT and Claude** behind a single provider-agnostic interface.

## 🧰 The Six Tools

| Tool | What it does |
| --- | --- |
| 🔍 **AI Code Review** | Surfaces bugs, security holes, code smells & performance issues with one-click fixes |
| 🕸️ **Architecture Analyzer** | Reverse-engineers system design, component flow, DB relations & API structure as live diagrams |
| 📄 **Documentation Generator** | Generates polished READMEs, API references & technical docs — export to MD / PDF / repo |
| 📊 **Resume Analyzer** | ATS score, missing-skills gap, line-level rewrites & career suggestions |
| 🌐 **Portfolio Analyzer** | Audits your portfolio site, GitHub & LinkedIn for a personal-brand score |
| 💬 **AI Interview Simulator** | Realistic technical interviews with scoring, weak-area detection & a study path |

## 🖼️ Screenshots

| Dashboard | Features |
| --- | --- |
| ![Dashboard](docs/screenshots/dashboard.png) | ![Features](docs/screenshots/features.png) |

| Code Review | Interview Simulator |
| --- | --- |
| ![Code Review](docs/screenshots/code-review.png) | ![Interview Simulator](docs/screenshots/interview.png) |

## 🏗️ Tech Stack

**Frontend** — Next.js 15 (App Router) · TypeScript · Tailwind CSS · shadcn-style UI · Framer Motion · React Query · Zustand · Recharts

**Backend** — NestJS 10 · TypeScript · MongoDB (Mongoose) · Redis + BullMQ · JWT auth (Passport) · Swagger · Helmet · class-validator

**AI** — Provider-agnostic layer with adapters for **Gemini**, **OpenAI** and **Claude**

## 🧱 Architecture

```
devpilot-ai/                       # npm-workspaces monorepo
├── apps/
│   ├── web/                       # Next.js 15 frontend
│   │   └── src/
│   │       ├── app/
│   │       │   ├── (marketing)/   # landing page (route group)
│   │       │   ├── dashboard/     # authenticated app + 6 tools
│   │       │   └── login/
│   │       ├── components/        # ui/ · marketing/ · dashboard/
│   │       ├── hooks/             # useSimulatedRun · useApiHealth
│   │       ├── store/             # Zustand global state
│   │       └── lib/               # api client · site content · utils
│   └── api/                       # NestJS backend
│       └── src/
│           ├── config/            # typed configuration
│           ├── common/            # filters · interceptors
│           └── modules/
│               ├── ai/            # provider abstraction (Gemini/GPT/Claude)
│               ├── auth/          # JWT, guards, password hashing
│               ├── users/
│               ├── analysis/      # BullMQ queue + worker pipeline
│               └── health/
├── docker-compose.yml             # MongoDB + Redis
└── package.json                   # workspaces
```

### Design decisions worth calling out

- **Provider-agnostic AI layer.** Every model implements a single `AiProvider` interface; `AiService` routes across them and falls back gracefully. Adding a new model is one adapter, not a refactor — **Dependency Inversion + Open/Closed** in practice.
- **Async by default.** Analyses are persisted as `queued`, enqueued to **BullMQ**, and processed by a worker with retries + exponential backoff. The API stays responsive and the workload scales horizontally.
- **Consistent API envelope.** A global interceptor wraps every success in `{ success, data, timestamp }` and a global filter normalises every error — predictable contracts for the frontend.
- **A real design system.** HSL CSS variables, glassmorphism surfaces, gradient utilities and a Framer Motion primitive set (`Reveal`, `AnimatedCounter`, `ScoreRing`) — not a bolted-on template.
- **Product polish.** A ⌘K command palette (Raycast-style), an instant zero-signup demo session that provisions a guest account, `prefers-reduced-motion` support, and a dynamic OG image for rich link previews.

### How the AI works (and works without keys)

The Code Review tool runs the **real pipeline**: the browser queues a job to NestJS, which persists it to MongoDB and dispatches it to a **BullMQ worker**; the worker calls the provider-agnostic `AiService` and the UI polls for results. With no API key configured, `AiService` falls back to a **heuristic engine** that statically scans the submitted source — so the product is fully functional out of the box and transparently upgrades to Gemini/GPT/Claude the moment a key is set.

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- Docker (for MongoDB + Redis) — optional for the frontend

### 1. Install
```bash
npm install
```

### 2. Spin up infrastructure (for the API)
```bash
npm run infra:up        # MongoDB :27017 + Redis :6379
```

### 3. Configure env
```bash
cp apps/api/.env.example apps/api/.env     # add an AI key (Gemini/OpenAI/Anthropic)
cp apps/web/.env.example apps/web/.env.local
```

### 4. Run
```bash
npm run dev:web         # http://localhost:3000
npm run dev:api         # http://localhost:4000/api/v1  (Swagger at /docs)
```

> The frontend is fully interactive on its own — the AI tools simulate the streaming
> analysis pipeline client-side, so you can explore the entire product without keys.
> Wire up the API + an AI key to make the analyses real.

## 📡 API Surface (excerpt)

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/api/v1/auth/register` | Create account, receive JWT tokens |
| `POST` | `/api/v1/auth/login` | Authenticate |
| `POST` | `/api/v1/analyses` | Queue a new analysis job |
| `GET` | `/api/v1/analyses/:id` | Poll analysis status & results |
| `GET` | `/api/v1/health` | Liveness probe |

Full interactive docs via **Swagger** at `http://localhost:4000/docs`.

## 🧪 Testing & CI

```bash
npm test            # Vitest — 19 unit tests across web + api
npm run typecheck   # strict tsc on both workspaces
```

- **API** — `AiService` provider routing + graceful mock fallback, heuristic review rules
- **Web** — `cn`/score/severity utilities and component `cva` variants
- **CI** — [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs typecheck → test → build on every push & PR

## 🐳 Run the whole stack in Docker

```bash
docker compose up --build        # web :3000 · api :4000 · mongo · redis
```

Both apps ship multi-stage `Dockerfile`s (Next.js **standalone** output for a tiny web image; compiled `dist` for the API).

## ☁️ Deployment

- **Frontend → Vercel** — root config in [`apps/web/vercel.json`](apps/web/vercel.json). Set project root to the repo, add `NEXT_PUBLIC_API_URL`, deploy.
- **Backend → Railway** — Dockerfile deploy via [`apps/api/railway.json`](apps/api/railway.json) with a health-checked `/api/v1/health`. Add the Railway MongoDB + Redis plugins and set `MONGODB_URI`, `REDIS_HOST`, `JWT_SECRET` and an AI key.

---

<div align="center">

Built with care to demonstrate **senior full-stack engineering** — premium UI/UX, enterprise architecture, real AI integration, and modern engineering practices.

</div>
