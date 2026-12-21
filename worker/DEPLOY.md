# Cloudflare Worker Deployment

## Prerequisites

- A Cloudflare account (sign up at https://dash.cloudflare.com/sign-up)
- Workers Paid plan ($5/month) if using Durable Objects for rate limiting
- Node.js 18+

## Steps

### 1. Install dependencies

```bash
cd worker
npm install
```

### 2. Authenticate with Cloudflare

**Option A: OAuth (needs browser access to localhost:8976)**
```bash
npx wrangler login
```

**Option B: API token (works without browser/on restricted networks)**
1. Go to https://dash.cloudflare.com/profile/api-tokens
2. Click "Create Token"
3. Use the "Edit Cloudflare Workers" template
4. Create the token and export it:
```bash
export CLOUDFLARE_API_TOKEN="your-token-here"
```

### 3. Subscribe to Workers Paid (if using Durable Objects)

Dashboard > Workers & Pages > Plans > Workers Paid ($5/month).

Skip this if rate limiting is refactored to use D1 instead.

### 4. Create the D1 database

```bash
npx wrangler d1 create decision-demo-db
```

Copy the `database_id` from the output and update `wrangler.toml`:
```toml
[[d1_databases]]
binding = "DB"
database_name = "decision-demo-db"
database_id = "YOUR-ID-HERE"   # <-- paste here
```

### 5. Initialize the database schema

```bash
npx wrangler d1 execute decision-demo-db --remote --file=./schema.sql
```

### 6. Register a Turnstile site (free)

1. Dashboard > Turnstile > Add site
2. Domain: `agileintelligency.com`
3. Widget type: Managed
4. Save the **site key** (for the frontend) and **secret key** (for step 7)

### 7. Set secrets

```bash
npx wrangler secret put AI_GATEWAY_API_KEY
# Paste your Vercel AI Gateway API key

npx wrangler secret put TURNSTILE_SECRET_KEY
# Paste the Turnstile secret key from step 6

npx wrangler secret put HMAC_SECRET
# Paste a random string, e.g.: openssl rand -hex 32
```

### 8. Update ALLOWED_ORIGIN (if needed)

In `wrangler.toml`, confirm `ALLOWED_ORIGIN` matches your frontend domain:
```toml
ALLOWED_ORIGIN = "https://agileintelligency.com"
```

### 9. Deploy

```bash
npx wrangler deploy
```

This outputs a URL like `decision-demo-api.<subdomain>.workers.dev`.

### 10. Custom domain (optional)

1. Dashboard > Workers & Pages > decision-demo-api > Settings > Domains & Routes
2. Add `api.agileintelligency.com`
3. Requires the domain to be on Cloudflare DNS

### 11. Set frontend environment variables

In the Next.js site, set these before building (in `.env.production` or GitHub Actions secrets):

```
NEXT_PUBLIC_DEMO_API_URL=https://api.agileintelligency.com
NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x...  # site key from step 6
```

These are only needed once the Worker and Turnstile are live. The frontend builds
and renders without them (defaults to `https://api.agileintelligency.com` and
skips the Turnstile widget).

## Vercel AI Gateway Setup

1. Create a **separate Vercel team** just for this demo (to isolate the $5 free credit)
2. Enable the AI Gateway on the team
3. Generate an API key: Team Settings > AI Gateway > API Keys
4. Use this key in step 7 above

**Important:** Never buy AI Gateway credits on this team. Buying moves the team
to the paid tier permanently and the $5 free credit stops.

## Useful commands

```bash
# Local development
npx wrangler dev

# Check logs
npx wrangler tail

# Run schema locally
npx wrangler d1 execute decision-demo-db --local --file=./schema.sql

# Check database contents
npx wrangler d1 execute decision-demo-db --remote --command="SELECT COUNT(*) FROM request_log"
```
