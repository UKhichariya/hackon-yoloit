# 3-Second Cart

**Amazon Now – Reimagining Urgent Shopping.** Type one messy phrase, get a
ready-to-checkout cart in seconds. No search. No browsing.

> "kid fever night no medicine" → Paracetamol + Thermometer + ORS, each with a
> situation-specific reason, plus one smart safety check ("how old is the child?").

## Why it's different

Not a search box. The visible product is the **reasoning + one smart clarifying
question** – a decision engine that feels like a thoughtful human assistant.

## Two surfaces

1. **Intent-to-cart** – messy phrase → reasoned, ready-to-checkout cart.
2. **Reorder essentials** – household staples bought on a cadence are surfaced as
   one-tap reorders ("due now"), plus a **"people like you also reorder"** rail.
   The app groups customers into cohorts by order-history similarity (cosine over
   purchase vectors) and recommends products popular in your cohort that you
   haven't bought yet. Reordering/accepting a suggestion updates your purchase
   vector, shifting your cohort and refreshing suggestions — a **live feedback loop**.
   See `lib/reorder.js`, `app/api/reorder/route.js`, `data/orders.js`.

## How it works

1. User types/says a short urgent phrase.
2. One Amazon Bedrock (Claude) call maps the phrase → a structured cart from a
   seeded catalog, with per-item reasons and an optional clarifying question.
3. UI renders the cart instantly with one-tap checkout.

If Bedrock credentials are not set, a built-in **local fallback engine** produces
the cart so the demo never breaks.

## Model choice

- **Prompt design / tuning:** Claude Opus (one-shot quality matters for the demo).
- **Runtime calls:** Claude Sonnet is fine for cost/speed during the hackathon.
  Set `BEDROCK_MODEL_ID` to switch.

## Run locally

Requires Node 20+ (see `.nvmrc`).

```bash
nvm use            # optional, picks Node 20
npm install
cp .env.example .env.local   # optional: add AWS creds for real Bedrock
npm run dev
```

Open http://localhost:3000

Quick health check: `curl http://localhost:3000/api/health`

## Scripts

- `npm run dev` – start the dev server
- `npm run build` – production build
- `npm run start` – serve the production build
- `npm run lint` – lint with `next/core-web-vitals`

## CI

`.gitlab-ci.yml` runs `install → lint → build` on every push and merge request.

## Stack

- Next.js (App Router) + React
- Amazon Bedrock (Anthropic Claude) via `@aws-sdk/client-bedrock-runtime`
- Deterministic local fallback engine (`lib/fallback.js`)
- Seeded mock catalog (`data/catalog.js`)
- Core prompt lives in `lib/prompt.js`

## Demo script (2-3 min)

1. Click **"kid fever night no medicine"** → cart appears with reasons + safety check.
2. Confirm the safety question → checkout button reveals total.
3. Click **"friends coming over in 20 mins"** → totally different cart, same speed.
4. Try a vague one ("feeling rough") and a multi-need one to show robustness.
5. Point at the `engine:` line – swap to real Bedrock by adding creds.
