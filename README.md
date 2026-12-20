# VATPilot

US sales tax monitoring, calculation, registration tracking and filing worksheets for SaaS companies.
Next.js 14 · React · TypeScript · Tailwind · Supabase (Auth, Postgres, RLS) · Stripe Payment Links · optional Gemini assistant.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. **Run `supabase/schema.sql`** in the Supabase SQL editor (tables, RLS policies, signup trigger). The app will not persist data until this is done.
4. Supabase → Authentication → URL Configuration: set Site URL to your domain and add `https://YOUR-DOMAIN/auth/callback` to Redirect URLs.
5. `npm run dev`

## Payments (Stripe)
Plans: Starter $47, Growth $57, Scale $97 (Payment Links in env vars). The checkout link carries `client_reference_id` (user id).
Plans are activated ONLY by the verified webhook `POST /api/stripe/webhook` (event `checkout.session.completed`; also `invoice.paid`, `invoice.payment_failed`, `customer.subscription.deleted`).
In Stripe, create a webhook endpoint to `https://YOUR-DOMAIN/api/stripe/webhook`, copy its signing secret to `STRIPE_WEBHOOK_SECRET`, and set `SUPABASE_SERVICE_ROLE_KEY`. Plan is inferred from the paid amount (4700/5700/9700 cents). Set each Payment Link's after-payment redirect to `/dashboard/billing?paid=1`.
Assumption: links are monthly subscriptions. Cancellation is via Stripe.

## Environment variables
See `.env.example`. Server-only: `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_WEBHOOK_SECRET`, `GEMINI_API_KEY`, `GEMINI_MODEL`.

## Hostinger deployment (Node.js hosting)
See `DEPLOYMENT.md`.

## Known limitations
- Tax data is state-level base rates and simplified thresholds/taxability; no local taxes. Verify before use.
- No billing-system integrations (CSV import only). No electronic filing with states.
- AI assistant needs `GEMINI_API_KEY`; without it the route returns a clear "not configured" error.
- The reference site (anrok.com) was blocked by Cloudflare (403) from the build environment, so the design is NOT a verified match; see `AUDIT.md`.
