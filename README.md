# Examing — Hybrid Client

Next.js 16 frontend mirror of the fullstack UI, wired to the FastAPI backend through `API_BASE_URL`.

```bash
cp .env.example .env   # API_BASE_URL points to hybrid-app/server
bun install
bun run check:env
bun run typecheck
bun run build
bun run start          # http://localhost:3001
```

Runs on port 3001. Runtime and builds use Node.js 22; installs use Bun 1.4.5. Never commit `.env` or secrets.

## How it talks to FastAPI

- Server components (`home`, institution timeline) call FastAPI directly with `API_BASE_URL` via `src/lib/api-server.ts` (`src/services/{stats,institutions}.ts`).
- Client components call same-origin routes proxied to FastAPI: `src/app/api/v1/[...path]/route.ts` forwards `/api/v1/*` (method, body, cookies, status, `Set-Cookie`, `Cache-Control`), and `src/app/uploads/[...path]/route.ts` forwards `/uploads/*`. The proxy forwards a client IP only from Vercel's own header. A browser-supplied `X-Forwarded-For` is not copied.
- `src/proxy.ts` sets per-request nonce CSP and security headers, same policy as `fullstack-app`.

## Pages

- `/` — home, daily counters, 25 institution cards
- `/institutions/[slug]` — cluster-aware paper timeline
- `/exam/[paperId]` — timed exam: start screen → runner → result with section breakdown and solution tabs
- `/practice/[paperId]` — paged practice with instant reveal and solution tabs
- `/admin` — admin login + reports, papers, imports, team, audit tabs
