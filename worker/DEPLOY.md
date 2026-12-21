# Cloudflare Worker Deployment

The Worker is a minimal proxy that validates requests and forwards them to the
Vercel AI Gateway, keeping the API key server-side. No database, no rate limiting,
no Durable Objects -- runs entirely on the Cloudflare Workers **free plan**.

## Prerequisites

- A Cloudflare account (sign up at https://dash.cloudflare.com/sign-up)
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

**Option B: API token (works on restricted networks)**
1. Go to https://dash.cloudflare.com/profile/api-tokens
2. Click "Create Token"
3. Use the "Edit Cloudflare Workers" template
4. Export the token:
```bash
export CLOUDFLARE_API_TOKEN="your-token-here"
```

### 3. Set the API key secret

```bash
npx wrangler secret put AI_GATEWAY_API_KEY
# Paste your Vercel AI Gateway API key
```

### 4. Deploy

```bash
npx wrangler deploy
```

This outputs a URL like `decision-demo-api.<subdomain>.workers.dev`.

### 5. Custom domain (optional)

Dashboard > Workers & Pages > decision-demo-api > Settings > Domains & Routes >
add `api.agileintelligency.com`. Requires the domain to be on Cloudflare DNS.

### 6. Set frontend environment variable

In the Next.js site, set before building (in `.env.production` or GitHub Actions secrets):

```
NEXT_PUBLIC_DEMO_API_URL=https://api.agileintelligency.com
```

Only needed once the Worker is live. The frontend builds and renders without it
(defaults to `https://api.agileintelligency.com`).

## Vercel AI Gateway Setup

1. Create a Vercel account/team
2. Enable the AI Gateway
3. Generate an API key: Team Settings > AI Gateway > API Keys
4. Use this key in step 3 above

## Useful commands

```bash
# Local development
npx wrangler dev

# Check logs
npx wrangler tail
```
