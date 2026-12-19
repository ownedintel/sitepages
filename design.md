# Design: Decision Model Demo (v3)

| | |
|---|---|
| **Status** | Draft for review |
| **Date** | 19 December 2026 |
| **Changes from v2** | One provider only: `perplexity/pplx-decider-v1.3` through Vercel AI Gateway. Multi-provider routing removed. New section 8 on logging and its legal requirements. |
| **Related** | `jev-decision-model-hosting-findings.md` (leaderboard numbers) |

---

## 1. Summary

This is a public web demo where a visitor describes a situation (the *state*), asks one or more typed questions with options, and sees the decision model's answer with a probability for each option.

- **Model:** Perplexity Decider v1.3, called through **Vercel AI Gateway** using the Gateway's free monthly credit.
- **Rate limit:** 2 requests per rolling hour without a CAPTCHA; **every request after that needs a new CAPTCHA**.
- **Stack:** static site on Cloudflare Pages, a Cloudflare Worker as the backend, Cloudflare Turnstile for the CAPTCHA, Durable Objects for rate limits and credit tracking, and D1 for logs.
- **Expected cost: $0 a month** while traffic stays within the Gateway's $5 free credit (about 277,000 typical requests every 30 days) and Cloudflare's free plan.

---

## 2. Goals and non-goals

### Goals
1. Let a visitor build a decision request (state, questions, options) without knowing JSON, and see readable results.
2. Rate limiting: 2 successful requests per rolling 60 minutes without a CAPTCHA, then a new CAPTCHA for every request.
3. Use only the Vercel AI Gateway free credit; never incur charges.
4. Log requests in a way that meets privacy law (section 8).

### Non-goals
- Other providers or models, failover, or cost-based routing. The design keeps a small adapter layer so they can be added later.
- Self-hosting.
- Free-text generation. The model only returns probabilities over the options it's given.
- User accounts.

---

## 3. The model and provider

| | |
|---|---|
| Model ID | `perplexity/pplx-decider-v1.3` |
| Served by | Perplexity, through Vercel AI Gateway |
| Leaderboard score | Full score 67.7 (rank #44 of 384), Jev Decision Index 0.4.1 |
| Median latency | 139 ms on the leaderboard's GPU; expect about 200–500 ms end to end through the Gateway |
| Context window | 262,144 tokens |
| Inputs | Text, JSON, images |
| Question types | `boolean` (true/false), `choice`, `score` (ordered levels) |
| Price | $0.02 per 1M input tokens; output is free; no Gateway markup |
| Free tier | Included in the Gateway free tier: **$5 of credit every 30 days**, starting from the team's first Gateway request |
| Free-tier rate limit | A lower per-model limit than the paid tier, enforced with `429` errors. Vercel doesn't publish the numbers, so measure them before launch. |
| Data retention | **Not** a Zero Data Retention (ZDR) model on the Gateway, so Perplexity may keep inputs under its own terms. This matters for section 8. |

**Calling it** (AI SDK, inside the Worker):

```ts
import { experimental_decide as decide } from "ai";
import { createGateway } from "@ai-sdk/gateway";

const gateway = createGateway({ apiKey: env.AI_GATEWAY_API_KEY });

const result = await decide({
  model: gateway("perplexity/pplx-decider-v1.3"),
  state: "Order 1182: a blender bought 45 days ago. Policy: 30 days.",
  questions: {
    eligible: { type: "boolean", instructions: "Is the return eligible under the policy?" },
    action: {
      type: "choice",
      instructions: "What should the agent do?",
      criteria: { refund: "Issue a full refund", decline: "Politely decline", escalate: "Escalate to a supervisor" },
    },
  },
  maxRetries: 0,   // the Worker handles 429s itself (section 6.3)
});
// result: answers per question with probabilities, plus usage (input tokens)
```

The `decide` function is marked *experimental* in the AI SDK. Pin the `ai` package version, and keep a fallback adapter that calls the Gateway's HTTP API directly.

### Cost

A typical request is about 900 input tokens: a 500-token state plus about 400 tokens of questions.

| Requests | Cost at $0.02 per 1M tokens |
|---:|---:|
| 1 | $0.000018 |
| 1,000 | $0.018 |
| 30,000 (1,000 a day) | $0.54 |
| **About 277,000** | **$5.00, the whole free credit** |

**What happens when the free credit runs out:** the Gateway rejects requests until the next 30-day period starts, and the demo shows "paused until <date>".

**Rules to keep it free:**
- **Never buy AI Gateway credits on this Vercel team.** Buying moves the team to the paid tier permanently, and the $5 free credit stops.
- While the team stays on the free tier, the free credit acts as a hard spending cap, so the demo can't create a bill.
- Use a **separate Vercel team** just for this demo, so other projects don't use up the credit or trigger a credit purchase.

---

## 4. Requirements

### Functional

| ID | Requirement |
|---|---|
| F1 | A **state** field: multi-line text, optional JSON mode, optional images. |
| F2 | One or more **questions**: key, type (true/false, pick one option, score on a scale), instructions, and options or ordered levels. |
| F3 | **Templates** that fill in the form with examples. |
| F4 | Results: chosen option, probability bars, latency, and the model name. |
| F5 | 2 successful requests per rolling 60 minutes without a CAPTCHA; every later request needs a new token. |
| F6 | A tracker estimating the free credit used, and a "paused until <date>" message when it runs out. |
| F7 | Logging as decided in section 8, with the matching notices and consent on the page. |
| F8 | An admin view: requests, errors, credit used, latency, and log export and deletion. |

### Non-functional

| ID | Requirement |
|---|---|
| N1 | End-to-end p50 under 1 s, p95 under 3 s. |
| N2 | The Gateway API key never reaches the browser. |
| N3 | Privacy requirements from section 8. |
| N4 | $0 a month. |

---

## 5. Architecture

```mermaid
flowchart LR
    U[Browser<br/>static page on Cloudflare Pages] -->|POST /api/decide<br/>+ Turnstile token when required| W[Backend<br/>Cloudflare Worker]
    W --> RL[(Rate-limit counters<br/>Durable Object per visitor)]
    W --> TS[Turnstile siteverify]
    W --> CR[(Free-credit tracker<br/>Durable Object)]
    W --> LOG[(Logs<br/>D1)]
    W -->|AI SDK decide, API key| G[Vercel AI Gateway]
    G --> P[Perplexity<br/>pplx-decider-v1.3]
```

### Request flow

```mermaid
sequenceDiagram
    participant B as Browser
    participant W as Worker
    participant L as Rate-limit counter
    participant T as Turnstile
    participant C as Credit tracker
    participant G as Vercel AI Gateway

    B->>W: POST /api/decide {request, captchaToken?, logConsent}
    W->>W: Validate input, estimate tokens
    W->>C: Is there enough free credit left?
    alt credit used up
        W-->>B: 503 {error: paused, resumesAt}
    end
    W->>L: Successful requests from this visitor in the last 60 min?
    alt 2 or more, and no token
        W-->>B: 429 {error: captcha_required}
    else 2 or more, with token
        W->>T: siteverify(token, ip). Each token works once.
    end
    W->>G: decide(pplx-decider-v1.3), 15 s timeout
    alt 200
        G-->>W: answers + usage
        W->>C: Record actual cost
        W->>L: Count this request
        W->>W: Write log record (section 8)
        W-->>B: 200 {answers, latencyMs, requestId}
    else 429 from Gateway
        W-->>B: 503 {error: busy, retryAfterS}
    else credit used up, or other error
        W->>C: Mark paused until next reset (if credit error)
        W-->>B: 503 {error: paused or unavailable}
    end
```

---

## 6. Components

### 6.1 User interface

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Decision Model Demo · Perplexity Decider v1.3          [Template ▾]      │
├───────────────────────────────────┬──────────────────────────────────────┤
│ STATE                             │ RESULTS                              │
│ ┌───────────────────────────────┐ │  action → decline            91%     │
│ │ Order 1182: customer asks to  │ │  ███████████████████░  decline  0.91 │
│ │ return a blender bought 45    │ │  █░░░░░░░░░░░░░░░░░░░  escalate 0.06 │
│ │ days ago. Policy: 30 days.    │ │  █░░░░░░░░░░░░░░░░░░░  refund   0.03 │
│ └───────────────────────────────┘ │                                      │
│ [Text | JSON]  [+ Add image]      │  eligible → false   P(true) = 4%     │
│ ~210 tokens of 8,000              │                                      │
│                                   │  312 ms · Request ID 7f3a-…  [Copy]  │
│ QUESTION 1 · Pick one option [🗑] │  [Copy JSON] [Show raw response]     │
│ Key: action                       │                                      │
│ Instructions: What should the ... │                                      │
│ OPTIONS                           │                                      │
│  refund   │ Issue a full refund   │                                      │
│  decline  │ Politely decline      │                                      │
│  escalate │ Escalate to a supv.   │                                      │
│  [+ Add option]                   │                                      │
│ QUESTION 2 · True / false    [🗑] │                                      │
│ [+ Add question]                  │                                      │
│                                   │                                      │
│ ⚠ Don't enter personal or confidential information. Requests are sent    │
│   to Vercel and Perplexity and logged as described in our Privacy notice.│
│ ☐ Let us keep the text of this request to improve the demo (optional)    │
│ ┌ Turnstile (after 2 requests in an hour) ┐                              │
│ [ Get decision ]   1 request left this hour without a CAPTCHA            │
└───────────────────────────────────┴──────────────────────────────────────┘
│ AI-generated results; may be wrong. Not for decisions about people.      │
│ Privacy notice · Terms of use · Contact          Powered by Perplexity   │
└──────────────────────────────────────────────────────────────────────────┘
```

**Behavior:**
- **Question types:**
  - "True / false" (`boolean`) needs only instructions.
  - "Pick one option" (`choice`) shows an options editor with a key and description per option.
  - "Score on a scale" (`score`) shows an editor for ordered levels.
- **Keys** are generated from the text and can be edited. They're checked for uniqueness and the pattern `^[a-z0-9_]{1,40}$`.
- **JSON mode:** the full request is editable and kept in sync with the form.
- **Token counter:** an estimate (characters ÷ 4) with a warning near the 8,000-token demo limit.
- **Images:** resized in the browser to at most 1,280 px and 1 MB; at most 2 per request.
- **CAPTCHA:** the page shows "N requests left this hour without a CAPTCHA". Once N is 0, the Turnstile widget appears for every request and resets after each response.
- **Results:**
  - `choice`: sorted probability bars with the winner highlighted.
  - `boolean`: true or false with P(true).
  - `score`: the chosen level and its position, for example "2 of 3".
  - Always shown: latency, the **request ID** (needed for deletion requests, section 8), "Copy JSON" and "Show raw response".
- **Errors:**
  - Request too long: "Shorten the state or remove questions."
  - Gateway rate limit: "The demo is busy. Try again in a few seconds."
  - Free credit used up: "The demo is paused until <date>."
- **Templates:** return eligibility, support ticket triage, content moderation, lead scoring, web-agent next step. Templates contain no personal data.

### 6.2 Rate limiting and CAPTCHA

**Rule:** each visitor may make **2 successful requests in any rolling 60 minutes** without a CAPTCHA. **Every request after that needs a new, valid Turnstile token.**

- **Visitor keys:** a request needs a CAPTCHA if *either* key has 2 or more requests in the last 60 minutes.
  - `ip:<HMAC(ip, salt rotated monthly)>`, using the /64 prefix for IPv6.
  - `cid:<signed random cookie id>`.
- **Counters:** one Durable Object per key stores the last few request timestamps and drops anything older than 60 minutes. Counting is exact and atomic. Only successful requests count.
- **CAPTCHA tokens** are verified with `siteverify` (including the IP) and accepted once each.
- **Hard caps,** even with a solved CAPTCHA:

  | Limit | Default |
  |---|---:|
  | Requests per visitor per hour | 30 |
  | Requests across all visitors per hour | 300 |

  These keep any one visitor from using up the free credit.

### 6.3 Gateway client

- **Timeout:** 15 s.
- **No automatic retries** (`maxRetries: 0`). A Gateway `429` is passed to the browser as "busy" with `retryAfterS`. Retrying on the server would use up the free tier's per-model limit faster.
- **Credit errors:** if the Gateway says the free credit is used up, the credit tracker marks the demo paused until the next reset.
- **Model ID** is a config value, so changing models later is one line.
- **Daily smoke test:** a cron job sends one small request to catch API changes or `decide` changes early.

### 6.4 Free-credit tracker

There's only one provider, so the tracker is much simpler than in v2:

```ts
type CreditTracker = {
  periodStart: string;          // the first Gateway request, then every 30 days
  allowanceUsd: 5.00;
  safetyMarginUsd: 0.25;        // pause slightly before the credit runs out
  usedUsd: number;              // sum of input_tokens * 0.02 / 1e6
  pausedUntil?: string;         // set when the Gateway reports the credit is used up
};
```

- Before each call, check `usedUsd + estimate <= allowanceUsd - safetyMarginUsd`.
- After each call, add the actual cost from `usage.inputTokens`.
- An hourly cron compares this with the credit balance shown on the Gateway dashboard or API, and logs any difference. The Gateway itself is the final cap, so a small error in the tracker can't create a bill.

### 6.5 Validating requests

| Check | Limit |
|---|---|
| Request size | 64 KB (1.5 MB with images) |
| Questions per request | 10 |
| Options per `choice` question | 2–50 |
| Levels per `score` question | 2–10 |
| Instructions | 500 characters |
| State | about 8,000 tokens |
| Images | at most 2; PNG, JPEG or WebP |

Requests that break these rules are rejected before any counting or Gateway call.

---

## 7. API

### `POST /api/decide`

```json
{ "request": { "state": "…", "questions": { … }, "images": [] },
  "captchaToken": "…",
  "logConsent": false }
```

- `captchaToken`: required once the visitor has made 2 requests in the last hour.
- `logConsent`: the opt-in checkbox from section 8.

| Code | Body |
|---|---|
| `200` | `{ answers, model, latencyMs, inputTokens, requestId }` |
| `400` / `413` | `{ error: "invalid_request" \| "too_long", details }` |
| `429` | `{ error: "captcha_required" \| "captcha_invalid" \| "rate_limited", retryAfterS? }` |
| `503` | `{ error: "busy", retryAfterS }` or `{ error: "paused", resumesAt }` |

Headers: `X-Requests-Before-Captcha`, `X-Request-Id`.

### Other endpoints

| Endpoint | Purpose |
|---|---|
| `GET /api/status` | `{ paused, resumesAt?, requestsBeforeCaptcha }` |
| `POST /api/privacy/delete` | `{ requestId }`: delete that request's log record (section 8.6) |
| `GET /admin/*` | Dashboard, credit, errors, log search, export and deletion (behind Cloudflare Access) |

---

## 8. Logging

### 8.1 Why log, and what

| Purpose | Needs request content? |
|---|---|
| Abuse detection (scripts, spam, illegal content) | Sometimes |
| Debugging errors and bad results | Often helpful |
| Cost and usage tracking | No |
| Seeing what people try, to improve templates and the demo | Yes |

### 8.2 Options

| Option | What is stored | Legal work needed | Recommendation |
|---|---|---|---|
| **A. Metadata only** | Time, request ID, hashed visitor keys, token count, number of questions, status, latency, cost | Smallest: privacy notice, retention period | **Default** |
| **B. A plus content with opt-in** | A, plus the state, questions and answers **only when the visitor ticks the checkbox** | Moderate: consent record, deletion process, longer privacy notice | **Recommended, together with A** |
| C. A plus content for every request | A, plus content for everyone | Most: a legal basis other than consent (usually legitimate interests, with a documented assessment), clear notice *before* use, careful handling of sensitive data | Avoid unless there's a clear need |
| D. A plus content for errors only | Content only for failed requests, kept 7 days | Similar to C, but smaller | An option for debugging |

### 8.3 Log records (options A + B)

**Metadata, logged for every request, kept 90 days:**

```json
{
  "request_id": "7f3a…",
  "ts": "2026-12-19T22:10:03Z",
  "visitor_ip_hash": "hmac…",        // salt rotates monthly, so records can't be linked across months
  "visitor_cookie_hash": "hmac…",
  "country": "DE",                    // from the CF-IPCountry header; no IP address stored
  "model": "perplexity/pplx-decider-v1.3",
  "input_tokens": 912,
  "questions": 2,
  "has_images": false,
  "captcha_required": true,
  "status": 200,
  "latency_ms": 312,
  "cost_usd": 0.0000182,
  "log_consent": false
}
```

**Content, only when `log_consent = true`, kept 30 days in a separate table:**

```json
{
  "request_id": "7f3a…",
  "consent_text_version": "2026-12-19",
  "state_redacted": "Order 1182: … [EMAIL] … [PHONE] …",
  "questions": { … },
  "answers": { … }
}
```

- **Images are never stored.** Only a flag that an image was present.
- **Automatic redaction** runs before storage: email addresses, phone numbers, card numbers, IBANs, government ID formats and IP addresses are replaced with placeholders. This reduces risk but isn't guaranteed to catch everything, so the privacy notice must still cover content.
- **Storage and access:**
  - D1 data is encrypted at rest.
  - Only the admin (behind Cloudflare Access, with SSO) can read logs.
  - Admin access to logs is itself logged.
- **Deletion:** a daily cron deletes content after 30 days and metadata after 90 days.
- **Raw IP addresses** are never stored. They're used only in memory for the CAPTCHA check and hashing.

### 8.4 Does logging add legal requirements?

**Short answer: yes.** Even metadata-only logging involves personal data, and logging request content adds more obligations.

> This section is an engineering summary, **not legal advice**. Requirements depend on where the operator is based and where visitors come from. Have it checked by a lawyer before launch, especially if the demo is run by a company or for commercial purposes.

**Personal data even without content:**
- IP addresses, even hashed (pseudonymous data), and cookie IDs count as **personal data** under the EU and UK GDPR.
- So the page needs a privacy notice **whatever** logging option is chosen.
- Under the GDPR, recording and processing IP addresses for security and abuse prevention can usually rely on **legitimate interests** (Art. 6(1)(f)).

**What content logging adds:**
- Visitors can type anything, including names, health details, or other people's information.
- Storing that text means **storing personal data, possibly sensitive data**, about the visitor and about other people. Under the GDPR, health, religion and similar information is "special category" data (Art. 9).

### 8.5 Requirements by area

| Area | Applies when | What to do on the page and in the system |
|---|---|---|
| **Privacy notice** (GDPR Art. 13; CalOPPA in California; similar US state laws) | Always | A linked page explaining: who runs the demo and a contact; what is collected (section 8.3); purposes; legal basis; recipients (**Cloudflare**, **Vercel**, **Perplexity**); international transfers; retention (30/90 days); visitor rights; how to complain to a regulator. Link it in the footer **and** next to the submit button. |
| **Legal basis for content** (GDPR Art. 6; Art. 7 if consent is used) | Content logging (options B–D) | The law requires **a** legal basis, not specifically consent. Logging content for abuse prevention or debugging (options C and D) can often rely on **legitimate interests**, with a documented assessment and clear notice. Consent is a **design choice** here, not a legal requirement: option B uses it because it's easy to explain and lets visitors decide. If consent is used, it must meet the GDPR standard: checkbox **unticked by default**, separate from other terms, clearly worded, not a condition of getting an answer, recorded (`log_consent`, `consent_text_version`, time), and withdrawable by deleting with the request ID. |
| **Sensitive data** (GDPR Art. 9) | Content logging | Warn visitors not to enter personal, health or confidential information (shown above the button). Redact automatically. Keep retention short. Delete promptly on request. Don't use logged content for training models without separate explicit consent. |
| **Visitor rights**: access, deletion, objection (GDPR Art. 15–21; CCPA/CPRA) | Always, but practical only for records you can find | Show the **request ID** with every result. Provide `POST /api/privacy/delete` and a contact email. Metadata is hashed and tied to no identity, so the notice should explain that a record can be found only by its request ID. Respond within 1 month (GDPR). |
| **Third parties that process the data** (GDPR Art. 28) | Always | Accept the data processing agreements (DPAs) of **Cloudflare** and **Vercel**. Perplexity processes requests for Vercel; check Vercel's list of subprocessors and Perplexity's data terms. **pplx-decider-v1.3 isn't a Zero Data Retention model**, so Perplexity may keep inputs. Say so in the privacy notice. (Vercel's ZDR option is a paid add-on, so it's not available on the free tier.) |
| **International transfers** (GDPR Chapter V) | EU/UK visitors; US processors | Rely on the processors' EU–US Data Privacy Framework certification or standard contractual clauses, and mention it in the notice. |
| **Retention and minimization** (GDPR Art. 5) | Always | Fixed retention periods, enforced by automatic deletion. Log only the fields in section 8.3. |
| **Security and data breaches** (GDPR Art. 32–34) | Always | Encryption, admin login with SSO, logged admin access. Have a short breach procedure: notify the regulator within **72 hours** if a breach is likely to put people at risk. |
| **Record of processing** (GDPR Art. 30) | Usually, because logging is continuous | Keep a one-page record of purposes, data, recipients, retention and security measures. |
| **Data protection impact assessment** (GDPR Art. 35) | Probably not required at this scale | Reconsider if content logging becomes widespread or sensitive data is likely (for example, a health-related template). Write down why one wasn't needed. |
| **Cookies** (EU ePrivacy rules; UK PECR) | Rate-limit cookie, Turnstile | Both are **strictly necessary** for security, so **no consent banner** is needed. Describe them in the privacy notice. **Adding analytics or advertising cookies would require a consent banner** for EU and UK visitors. |
| **US state privacy laws** (CCPA/CPRA and others) | Mostly above size thresholds a demo won't reach | Usually don't apply to a small non-commercial demo. CalOPPA still requires a visible privacy policy for sites collecting personal information from California residents. If the operator is a larger company, its existing privacy program applies. |
| **Children** (COPPA in the US; GDPR Art. 8) | If children might use it | State in the terms that the demo isn't for children under 13 (16 in some EU countries), and don't target children. |
| **AI transparency** (EU AI Act Art. 50, from August 2026) | Public AI system | Clearly label results as AI-generated and possibly wrong. Don't allow or suggest using the demo for decisions about people (hiring, credit, etc.), which could make it high-risk under the AI Act. |
| **Terms of use** | Always | Acceptable use (no unlawful or harmful content, no personal data about others, no automated scraping); no warranty; the model's results are not advice; a licence to logged content only if consented; and the provider's own usage policies (Vercel, Perplexity) passed on to visitors. |
| **Law enforcement requests and illegal content** | Content logging | A short process for removing illegal content found in logs and for responding to authorities. Short retention reduces exposure. |

### 8.6 Changes to the page because of logging

1. **Footer links:** Privacy notice · Terms of use · Contact.
2. **Notice above the submit button:** "Don't enter personal or confidential information. Requests are sent to Vercel and Perplexity and logged as described in our Privacy notice."
3. **Optional, unticked checkbox:** "Let us keep the text of this request for 30 days to improve the demo." It links to the privacy notice, and leaving it unticked never blocks a request.
4. **Request ID** shown with every result, with a "Delete my request" link that calls `/api/privacy/delete`.
5. **AI label:** "AI-generated results; may be wrong. Not for decisions about people."
6. **No cookie banner,** as long as only strictly necessary cookies are used (section 8.5).

### 8.7 Recommendation

- **Start with option A (metadata only) plus option B (content only with opt-in).** This keeps the legal work small: a privacy notice, terms, a deletion endpoint, DPAs and a one-page record of processing. The opt-in is a product choice for transparency and lower risk; the law doesn't require consent specifically, as long as some valid legal basis applies.
- **Avoid logging content for everyone (option C).** It needs a stronger legal case, more careful handling of sensitive data, and is harder to explain to visitors.
- **Remember the provider keeps data too:** even with no logging on your side, Perplexity may retain inputs, because v1.3 isn't Zero Data Retention. The privacy notice and the warning above the button are needed either way.

---

## 9. Technical stack

### Option A: Cloudflare frontend and backend, Vercel AI Gateway for the model (recommended)

| Layer | Technology |
|---|---|
| Frontend | Cloudflare Pages; Svelte or React + Vite, Tailwind, Turnstile widget |
| Backend | Cloudflare Worker (TypeScript) with Hono; `ai` + `@ai-sdk/gateway` with an API key |
| Rate limits, credit tracker, used tokens | Durable Objects |
| Logs | D1 (metadata and opt-in content in separate tables) |
| Scheduled jobs | Cron Triggers (deletion after retention, credit check, smoke test) |
| Admin access | Cloudflare Access |

- **Cost:** $0. Workers Paid ($5 a month) is needed only if free Durable Object or D1 limits are exceeded.
- **Pros:** Cloudflare's free plan allows commercial use; Turnstile is built in; exact counters.
- **Cons:** two vendors (Cloudflare and Vercel).

### Option B: Everything on Vercel

| Layer | Technology |
|---|---|
| App | Next.js on Vercel; AI Gateway called natively with OIDC (no API key needed) |
| Rate limits, credit tracker | Upstash Redis (`@upstash/ratelimit`, Lua scripts) |
| Logs | Neon Postgres or Upstash |
| CAPTCHA | Turnstile (works outside Cloudflare) |

- **Cost:** $0 on the Hobby plan, plus the Upstash and Neon free tiers.
- **Pros:** one main vendor; simplest Gateway setup.
- **Cons:** **Vercel's Hobby plan allows only personal, non-commercial use.** If the demo promotes a business or product, it needs Pro (from $20 a month). Two more data vendors (Upstash, Neon) to add to the privacy notice.

### Option C: Python FastAPI container

FastAPI on Fly.io, Cloud Run or Render, with Redis or Postgres, calling the Gateway's HTTP API. Costs $0–5 a month and avoids vendor lock-in, but the experimental `decide` helper exists only in the TypeScript AI SDK, so the HTTP request has to be built by hand.

---

## 10. Security

- **API key:** the Gateway API key is stored only as a Worker secret and scoped to a dedicated Vercel team.
- **Cross-origin access:** the API accepts requests only from the demo's own domain.
- **CAPTCHA tokens** are verified on the server, each used once and tied to the visitor's IP.
- **Untrusted input:** request content is escaped when displayed; images are checked by type and size; nothing from a request is ever executed.
- **Logs:** access only through Cloudflare Access; admin access is itself logged; retention is enforced by cron.

---

## 11. Testing

- **Unit tests:**
  - The 3rd request in a rolling 60 minutes and every later one need a CAPTCHA; used tokens are rejected; old requests stop counting after 60 minutes.
  - The credit tracker pauses near $5 and resets after 30 days.
  - Validation limits.
  - Redaction patterns.
  - Content is stored only when `log_consent=true`.
- **Gateway client tests:** recorded responses for 200, 429, credit used up, and 5xx.
- **End-to-end (Playwright, Turnstile test keys):**
  - Form → result, with the request ID shown.
  - The 3rd and 4th requests each need a new CAPTCHA.
  - The opt-in checkbox stores content; unticked doesn't.
  - "Delete my request" removes the records.
  - The paused message appears when the credit is used up.
- **Daily live smoke test** against `pplx-decider-v1.3`.

---

## 12. Rollout plan

| Phase | Scope | Rough effort |
|---|---|---|
| 1. MVP | Pages UI, Worker with the Gateway client, Turnstile with the every-request rule, credit tracker | 4–5 days |
| 2. Logging | D1 tables, redaction, retention cron, deletion endpoint, admin log view | 2–3 days |
| 3. Legal pages | Privacy notice, terms, notice text and checkbox, accept Cloudflare and Vercel DPAs, record of processing, **legal review** | 2 days plus review time |
| 4. Launch | Measure the free-tier rate limit, smoke tests, kill switch, launch | 1 day |

---

## 13. Open questions

1. **Who runs the demo, and is it commercial?** This determines which privacy laws apply and whether Vercel's Hobby plan is allowed (option B).
2. **Logging option:** A + B (recommended), or add D (content for failed requests, 7 days)?
3. **Images:** allow them at launch? They're never logged, but they're still sent to Perplexity.
4. **Free-tier rate limit:** if the Gateway's per-model limit is too low for launch traffic, the choices are a queue, a clearer "busy" message, or later moving to a paid setup.
