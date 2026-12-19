# Examing — Hybrid Client

Next.js 16 frontend mirror wired to the FastAPI backend through `API_BASE_URL`.

```bash
cp .env.example .env   # then fill local values
bun install
bun run check:env
bun run dev
```

Runs on port 3001. Runtime and builds use Node.js 22; installs use Bun 1.4.5. Never commit `.env` or secrets.
