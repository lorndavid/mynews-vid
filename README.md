# Sovann — Cambodia News Platform

A production-ready digital news platform for Cambodia: a public **frontend**
(Next.js), a **backend API** (Express + MongoDB + Redis + MinIO) and an
**admin CMS** (React + Vite) — all runnable locally with a single Docker
command.

```
┌──────────────────┐        ┌──────────────────┐
│  Public Frontend │        │  Admin Dashboard │
│    :3000         │        │    :3001         │
└────────┬─────────┘        └────────┬─────────┘
         │                           │
         ▼                           ▼
        ┌─────────────────────────────────────┐
        │          Backend API :4000          │
        │             /api/v1                 │
        └──────┬───────────────┬──────────────┘
               ▼               ▼
        ┌────────────┐   ┌────────────┐
        │  MongoDB   │   │   Redis    │
        └────────────┘   └────────────┘
               ┌──────────────────────┐
               │  MinIO (media) :9000 │
               └──────────────────────┘
```

---

## Quick start

```bash
cp .env.example .env
docker compose up -d --build
docker compose ps
```

| Service   | URL                                   |
|-----------|---------------------------------------|
| Frontend  | http://localhost:3000                 |
| Admin     | http://localhost:3001                 |
| Backend   | http://localhost:4000                 |
| Swagger   | http://localhost:4000/api/docs        |
| MinIO API | http://localhost:9000                 |
| MinIO UI  | http://localhost:9001                 |

Then seed demo data (users, categories, authors, articles, breaking news, ads):

```bash
docker compose exec backend npm run seed
```

Default admin login (development only):

```
admin@example.local
change-me-now
```

> Change `SEED_ADMIN_PASSWORD` in `.env` before going anywhere near production.

---

## Project layout

```
├── frontend/     # Public news site (Next.js) — existing frontend, integrated
├── backend/      # Express + TypeScript API (Mongoose, Redis, MinIO, BullMQ)
├── admin/        # CMS dashboard (React + Vite + TanStack Query)
├── docker-compose.yml
├── .env.example
└── README.md
```

### Backend

Layered architecture — `routes → controllers/services → models`, with a DTO
layer so Mongoose documents are never leaked to the API.

- **Auth** — JWT access + rotating refresh tokens (httpOnly cookies), bcrypt
  password hashing, RBAC with granular permissions (articles.publish, ads.manage…)
- **Roles** — `SUPER_ADMIN · ADMIN · EDITOR · WRITER · MODERATOR · AD_MANAGER · ANALYST`
- **Articles** — full newsroom workflow `DRAFT → IN_REVIEW → APPROVED →
  SCHEDULED → PUBLISHED` (with rejection back to draft), revision history with
  compare/restore, token-protected previews, scheduled publishing via BullMQ,
  bilingual (Khmer/English) content with a structured block editor contract.
- **Media** — uploads validated, processed with sharp (WebP variants:
  original/large/medium/thumbnail), stored in MinIO (`articles/…`,
  `authors/…`), never in MongoDB; usage-checked deletion.
- **Content** — categories (hierarchical), tags (merge), authors, comments
  (moderation), breaking news (activate/schedule), advertisements (placements,
  impression/click tracking), sponsors, newsletter subscribers.
- **Discovery** — search (Mongo text index + Khmer regex fallback), trending
  score (recent views + engagement + recency decay, cached in Redis), most-read
  (today/week/month), related articles.
- **Analytics** — view tracking via Redis counters aggregated to MongoDB,
  dashboard stats, views/published series, category/author/ad performance.
- **Ops** — BullMQ workers (scheduled publish, analytics aggregation), Pino
  structured logging with request IDs, typed errors, Helmet, CORS by env,
  rate limiting (Redis-backed), Swagger at `/api/docs`, `/health` checks.

### Admin

Professional CMS optimized for daily newsroom work:

- Dashboard with live stats + charts (real backend data)
- Article editor: two-column layout, structured blocks, debounced autosave,
  unsaved-changes guard, publish/schedule/submit-review sidebar, revisions
- Media library: drag-and-drop multi-upload, grid, metadata editing, usage
  check before delete, copy URL
- Categories (hierarchical), tags (merge), authors, comments moderation,
  advertisements, breaking news (one-click activate), users & roles, settings,
  audit logs
- Global search (⌘K), notifications, dark/light/system themes, responsive
  sidebar; visually consistent with the public site (same clay-accent palette)

### Frontend integration

The frontend keeps its existing design. Backend DTOs mirror the frontend's
types exactly (`Article`, `Category`, `Author`, `BreakingItem`, `AdUnit`), so
switching data sources is a drop-in change:

- `frontend/lib/api/` — typed client for articles, categories, authors, tags,
  sponsors, comments, newsletter, search, trending, breaking news and ads
  (public API v1)
- `frontend/lib/api/data.ts` — async adapter with the same surface as the mock
  layer; falls back to mock data if the backend is unreachable (no blank pages)
- `frontend/lib/data/registry.ts` — runtime entity registry: API fetches
  register authors/categories/tags/sponsors by slug so components resolve
  backend entities even when they don't exist in the mock dataset
- `NEXT_PUBLIC_DATA_SOURCE=mock|api` — flip to `api` to read from the backend
- **All content pages are migrated**: homepage, article pages (incl. video),
  category & subcategory landing pages (with pagination), authors list +
  author pages, search results, sitemap, RSS and the search API route all read
  from the backend when `api` mode is enabled. Article pages are
  `force-dynamic` so newly published articles appear immediately.
- **Homepage endpoint** — `GET /api/v1/homepage` returns the hero, latest
  feed, category sections, video/photo rails, most-read, picks, sponsored
  stories and ads in one Redis-cached request; the frontend uses it and falls
  back to the mock layer if unavailable.
- **Engagement is wired end-to-end**: the newsletter form posts to
  `/api/v1/newsletter/subscribe` (no fake confirmations), the article page
  lists approved comments and submits new ones for moderation
  (`/api/v1/comments`), and article views are tracked via
  `/api/v1/articles/:id/view` (once per session, backend rate-limited).
- Images without a featured photo render a stable brand-tinted placeholder
  instead of crashing.
- Next.js rewrites proxy same-origin `/api/v1` → backend; MinIO is whitelisted
  for `next/image`

---

## Public API (v1)

```text
GET  /api/v1/articles              GET  /api/v1/authors
GET  /api/v1/articles/:slug        GET  /api/v1/authors/:slug
GET  /api/v1/articles/latest       GET  /api/v1/tags
GET  /api/v1/articles/featured     GET  /api/v1/search?q=
GET  /api/v1/articles/trending     GET  /api/v1/breaking-news
GET  /api/v1/articles/most-read    GET  /api/v1/advertisements
GET  /api/v1/articles/related      GET  /api/v1/sponsored
GET  /api/v1/categories            POST /api/v1/newsletter/subscribe
GET  /api/v1/categories/:slug      POST /api/v1/articles/:id/view
GET  /api/v1/homepage              GET  /api/v1/comments?articleId=
GET  /api/v1/tags                  POST /api/v1/comments
```

Responses use a consistent envelope: `{ success, data, meta? }` / `{ success: false, error: { code, message } }`.

Admin endpoints live under `/api/v1/admin/*` and require authentication +
permission. Full documentation: **http://localhost:4000/api/docs**.

---

## Development without Docker

Each app runs standalone:

```bash
# Backend
cd backend && cp .env.example .env
docker compose up -d mongodb redis minio minio-console   # infra only
npm install && npm run dev

# Admin
cd admin && npm install && npm run dev        # http://localhost:3001

# Frontend
cd frontend && npm install && npm run dev     # http://localhost:3000
```

The admin dev server proxies `/api` → `http://localhost:4000`; the frontend
proxies `/api/v1` → `http://localhost:4000` via Next rewrites.

---

## Useful commands

```bash
docker compose logs -f backend
docker compose logs -f admin
docker compose restart backend
docker compose exec backend npm run seed
docker compose exec backend npm test
```

### Backups

```bash
# MongoDB
docker compose exec mongodb mongodump --archive=/tmp/dump.gz --gzip
docker compose cp mongodb:/tmp/dump.gz ./backup-$(date +%F).gz
# Restore:
docker compose cp ./backup-YYYY-MM-DD.gz mongodb:/tmp/dump.gz
docker compose exec mongodb mongorestore --archive=/tmp/dump.gz --gzip

# MinIO media (lives separately from the database)
docker compose exec minio sh -c 'mc mirror --overwrite local/news-media /tmp/media-backup'
docker compose cp minio:/tmp/media-backup ./media-backup-$(date +%F)
```

`docker compose down` keeps volumes; only `docker compose down -v` destroys
data — avoid it unless you want a clean slate.

---

## Troubleshooting

**MongoDB connection failed** — confirm the container is up and the URI is
reachable from the backend:

```bash
docker compose ps | grep mongodb
docker compose exec mongodb mongosh --quiet --eval 'db.runCommand({ ping: 1 })'
```

**Redis unavailable / caching errors** — the backend degrades gracefully (it
reads from MongoDB when Redis is down), but check health and logs:

```bash
docker compose exec redis redis-cli ping
curl -s http://localhost:4000/health
```

**MinIO unavailable / images not loading** — verify the service, bucket and
public URL. The public URL must be reachable from the *browser*:

```bash
docker compose ps | grep minio
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:9000/minio/health/live
```

If images load in the admin but not the public site, check that
`MINIO_PUBLIC_URL` is a browser-reachable origin (e.g. `http://localhost:9000`,
not the Docker service name).

**CORS error** — the backend allows `FRONTEND_URL` and `ADMIN_URL` only. Make
sure `.env` matches the ports you actually use (`http://localhost:3000` /
`http://localhost:3001`); changing ports means updating the env and rebuilding
`backend`.

**Admin cannot login** — the seed must have run, and the email/password come
from `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` in `.env`:

```bash
docker compose exec backend npm run seed
docker compose exec backend node -e "console.log(process.env.SEED_ADMIN_EMAIL)"
```

**Frontend cannot reach backend** — check the backend health and the Next
rewrite target:

```bash
curl -s http://localhost:4000/health
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/api/v1/articles/latest
```

**Scheduled publishing not working** — confirm the BullMQ worker runs inside
the backend container and Redis is healthy; failed jobs are logged with a
`job` context:

```bash
docker compose logs -f backend | grep -i "publish\|job"
```

**Docker container unhealthy** — inspect the healthcheck and logs:

```bash
docker compose ps
docker inspect --format '{{json .State.Health}}' sovann-news-backend-1
docker compose logs <service>
```

**Homepage shows stale content** — the homepage endpoint is cached in Redis
(90s TTL) and invalidated on publish. If it looks wrong after a publish,
clear the cache: `docker compose exec redis redis-cli DEL homepage`.

---

## Tests

```bash
cd backend && npm test        # auth, RBAC, articles, publishing, search, categories
```

Requires MongoDB (the test helper uses a throwaway DB). Run from a shell
without the Docker env exported, or override `MONGO_URI` to the test DB.

---

## Roadmap notes

- Meilisearch/OpenSearch migration for Khmer search at scale (search service is
  isolated behind one module)
- OAuth providers (auth service is structured for it)
- Email provider for newsletters + notifications (subscriber/unsubscribe
  architecture is in place)
- Observability: metrics hooks and request IDs already exist; Prometheus +
  Grafana can be added without structural changes
