# AI Pipeline Server

Hardened Express + MongoDB backend with production logging and a server-side LLM proxy (Anthropic Claude). The AI API key never reaches the client.

## What's inside

- **Security:** Helmet + two-tier rate limiting (general API + a stricter one for `/api/ai`)
- **Logging:** Winston (file + console) with Morgan piped into it — no `console.log` in the request path
- **AI proxy:** `POST /api/ai/generate` calls Claude server-side
- **Enrichment:** `POST /api/data` auto-categorizes/tags/summarizes with Claude before saving to MongoDB
- **Error handling:** central error middleware, all errors go to `logs/error.log`

## Setup

```bash
npm install
cp .env.example .env
# then fill in MONGO_URI and ANTHROPIC_API_KEY in .env
npm run dev
```

Server runs on `http://localhost:5000` by default. Check it's alive:

```bash
curl http://localhost:5000/health
```

## Endpoints

| Method | Path              | Description                              |
|--------|-------------------|-------------------------------------------|
| GET    | `/health`         | Liveness check                            |
| POST   | `/api/ai/generate`| Raw prompt → Claude response (rate-limited to 10/min) |
| POST   | `/api/data`        | Create entry — auto-enriched with category/tags/summary |
| GET    | `/api/data`        | List all entries                          |
| GET    | `/api/data/:id`    | Get one entry                             |
| DELETE | `/api/data/:id`    | Delete an entry                           |

### Example

```bash
curl -X POST http://localhost:5000/api/data \
  -H "Content-Type: application/json" \
  -d '{"title":"Server outage report","body":"API latency spiked to 4s during the deploy window."}'
```

## Load / leak testing before deploy

```bash
npm install -g autocannon
autocannon -c 50 -d 20 http://localhost:5000/api/data
```

## Deploy

**Render:** New Web Service → connect repo → build `npm install` → start `npm start` → add env vars in dashboard.

**Railway:**
```bash
npm install -g @railway/cli
railway login
railway init
railway up
railway variables set MONGO_URI="..." ANTHROPIC_API_KEY="..." CLIENT_ORIGIN="https://your-frontend.com"
```

Set `CLIENT_ORIGIN` to your deployed frontend's exact URL (comma-separate multiple origins for staging + prod) so CORS allows it.
